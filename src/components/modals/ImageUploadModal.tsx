import React, { useState, useRef } from 'react';
import './ImageUploadModal.css';

import { REPO_PAGES_BASE } from '../../../deprecated/git-images/repo';
import { ENDPOINT_GITIMAGES } from '../../../deprecated/git-images/endpoint';

type UploadState = 'idle' | 'uploading' | 'success' | 'error';

type ImageUploadModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onUpload: (url: string) => void;
    currentValue: string;
};

const ImageUploadModal: React.FC<ImageUploadModalProps> = ({ isOpen, onClose, onUpload, currentValue }) => {
    const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
    const [url, setUrl] = useState(currentValue);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadState, setUploadState] = useState<UploadState>('idle');
    const [progress, setProgress] = useState(0);
    const [statusMessage, setStatusMessage] = useState('');
    const [uploadedImageUrl, setUploadedImageUrl] = useState('');
    const [logicalName, setLogicalName] = useState('');
    const [altText, setAltText] = useState('');
    const [showToast, setShowToast] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!isOpen) return null;

    const handleUrlSubmit = () => {
        onUpload(url);
        onClose();
    };

    const handleFileBrowse = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        processFile(file);
    };

    const buildWebpUrlFromUploadPath = (uploadPath: string) => {
        const filename = uploadPath.split("/").pop() || "";
        const dotIndex = filename.lastIndexOf(".");
        const baseName = dotIndex >= 0 ? filename.slice(0, dotIndex) : filename;
        return `${REPO_PAGES_BASE}/images/${baseName}.webp?v=${Date.now()}`;
    };

    const checkUrlExists = async (url: string) => {
        try {
            const res = await fetch(url, { method: "HEAD" });
            return res.ok;
        } catch {
            return false;
        }
    };

    const processFile = async (file: File | undefined) => {
        if (!file || !file.type.startsWith('image/')) return;

        setUploadState('uploading');
        setProgress(10);
        setStatusMessage('10% — checking dimensions');

        try {
            // Load image to check dimensions
            const img = new Image();
            const objectUrl = URL.createObjectURL(file);

            await new Promise((resolve, reject) => {
                img.onload = resolve;
                img.onerror = reject;
                img.src = objectUrl;
            });

            // VALIDATE SIZE
            const width = img.width;
            const height = img.height;
            const aspectRatio = width / height;

            // Optional: You might want to disable this if clients want to upload anything
            // but keeping it for now as per current requirements.
            if (width < 300 || height < 200) {
                setStatusMessage('Please upload a larger image (at least 300×200).');
                setUploadState('error');
                return;
            }

            setProgress(20);
            setStatusMessage('20% — uploading to server');

            // --- REAL UPLOAD START ---
            const formData = new FormData();
            formData.append("file", file);

            const res = await fetch(ENDPOINT_GITIMAGES, {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(`Upload failed (HTTP ${res.status}): ${errorText}`);
            }

            const json = await res.json() as { path: string };
            const uploadedPath = json?.path;

            if (!uploadedPath) {
                throw new Error("Server did not return image path");
            }

            setProgress(50);
            setStatusMessage('50% — upload success! converting to webp');

            const webpUrl = buildWebpUrlFromUploadPath(uploadedPath);

            // Wait for WebP (polling)
            const maxAttempts = 30;
            const delayMs = 2000;
            let webpReady = false;

            for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                const pollProgress = 50 + Math.round((attempt / maxAttempts) * 40);
                setProgress(pollProgress);
                setStatusMessage(`${pollProgress}% — waiting for conversion (${attempt}/${maxAttempts})`);

                const ok = await checkUrlExists(webpUrl);
                if (ok) {
                    webpReady = true;
                    break;
                }
                await new Promise((r) => setTimeout(r, delayMs));
            }

            if (!webpReady) {
                throw new Error("Conversion timed out. Please try again or check back later.");
            }

            // --- REAL UPLOAD END ---

            setStatusMessage('95% — finalizing');
            setProgress(95);
            await new Promise(resolve => setTimeout(resolve, 400));

            setUploadedImageUrl(webpUrl);
            setProgress(100);
            setStatusMessage('Upload successful ✅');
            setShowToast(true);

            setTimeout(() => {
                setShowToast(false);
                setUploadState('success');
            }, 1000);
        } catch (error: any) {
            console.error("Upload error:", error);
            setStatusMessage(`Upload failed ❌ — ${error.message || 'unknown error'}`);
            setUploadState('error');
        }
    };

    const handleConfirmSave = () => {
        onUpload(uploadedImageUrl);
        onClose();
        // Reset state for next use
        setUploadState('idle');
        setProgress(0);
        setStatusMessage('');
        setUploadedImageUrl('');
        setLogicalName('');
        setAltText('');
    };

    const handleRetry = () => {
        setUploadState('idle');
        setProgress(0);
        setStatusMessage('');
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const file = e.dataTransfer.files?.[0];
        processFile(file);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <div className="tab-group">
                        <button
                            className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
                            onClick={() => setActiveTab('upload')}
                        >
                            Upload
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'url' ? 'active' : ''}`}
                            onClick={() => setActiveTab('url')}
                        >
                            Link (URL)
                        </button>
                    </div>
                    <button className="close-modal-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="modal-content">
                    {activeTab === 'upload' ? (
                        <div className="upload-view">
                            {uploadState === 'idle' && (
                                <div
                                    className={`drop-zone ${isDragging ? 'dragging' : ''}`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                >
                                    <div className="dashed-border">
                                        <div className="folder-icon">
                                            <svg width="80" height="64" viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="25" y="10" width="30" height="20" rx="2" fill="white" />
                                                <path d="M72 56V20C72 17.7909 70.2091 16 68 16H42L36 10H12C9.79086 10 8 11.7909 8 14V56C8 58.2091 9.79086 60 12 60H68C70.2091 60 72 58.2091 72 56Z" fill="#4F46E5" />
                                                <path d="M8 24H72V56C72 58.2091 70.2091 60 68 60H12C9.79086 60 8 58.2091 8 56V24Z" fill="#6366F1" />
                                            </svg>
                                        </div>
                                        <p className="upload-text">
                                            Drag your documents, photos, or<br />
                                            videos here to start uploading.
                                        </p>
                                        <div className="divider">
                                            <span className="divider-line"></span>
                                            <span className="divider-text">OR</span>
                                            <span className="divider-line"></span>
                                        </div>
                                        <button className="browse-btn" onClick={handleFileBrowse}>Browse files</button>
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            style={{ display: 'none' }}
                                            accept="image/*"
                                            onChange={handleFileChange}
                                        />
                                    </div>
                                </div>
                            )}

                            {uploadState === 'uploading' && (
                                <div className="upload-progress">
                                    <div className="progress-container">
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                                        </div>
                                        <div className="progress-status">{statusMessage}</div>
                                    </div>
                                    {showToast && (
                                        <div className="success-toast">
                                            {statusMessage}
                                        </div>
                                    )}
                                </div>
                            )}

                            {uploadState === 'success' && (
                                <div className="upload-success">
                                    <div className="image-preview">
                                        <img src={uploadedImageUrl} alt="Uploaded" className="preview-image" />
                                    </div>
                                    <div className="metadata-fields">
                                        <div className="field-group">
                                            <label className="field-label">Logical Name (optional)</label>
                                            <input
                                                type="text"
                                                className="field-input"
                                                value={logicalName}
                                                onChange={(e) => setLogicalName(e.target.value)}
                                                placeholder="Enter a name for this image"
                                            />
                                        </div>
                                        <div className="field-group">
                                            <label className="field-label">Alt Text (optional)</label>
                                            <input
                                                type="text"
                                                className="field-input"
                                                value={altText}
                                                onChange={(e) => setAltText(e.target.value)}
                                                placeholder="Describe this image for accessibility"
                                            />
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button className="cancel-btn" onClick={onClose}>Cancel</button>
                                        <button className="confirm-btn" onClick={handleConfirmSave}>Confirm & Save</button>
                                    </div>
                                </div>
                            )}

                            {uploadState === 'error' && (
                                <div className="upload-error">
                                    <div className="error-message">{statusMessage}</div>
                                    <div className="modal-footer">
                                        <button className="cancel-btn" onClick={onClose}>Cancel</button>
                                        <button className="confirm-btn" onClick={handleRetry}>Try Again</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="url-view">
                            <label className="modal-label">External Image URL</label>
                            <div className="url-input-wrapper">
                                <input
                                    type="text"
                                    className="modal-input"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="https://example.com/image.jpg"
                                    autoFocus
                                />
                            </div>
                            <p className="url-hint">Paste a link to an image from the web (Unsplash, Imgur, etc.)</p>
                            <div className="modal-footer">
                                <button className="cancel-btn" onClick={onClose}>Cancel</button>
                                <button className="confirm-btn" onClick={handleUrlSubmit}>Apply Link</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ImageUploadModal;
