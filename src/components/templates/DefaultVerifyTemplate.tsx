import React from "react";
import "./DefaultVerifyTemplate.css";

export type VerifyState = 'loading' | 'verifying' | 'processing' | 'success' | 'failure';

export interface DefaultVerifyTemplateProps {
    state: VerifyState;
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
}

const DefaultVerifyTemplate: React.FC<DefaultVerifyTemplateProps> = ({
    state,
    title,
    description,
    actionLabel,
    onAction
}) => {
    return (
        <div className="verify-wrapper">
            <div className="verify-card">
                <div className="verify-icon-container">
                    {(state === 'loading' || state === 'verifying' || state === 'processing') && (
                        <div className="verify-spinner"></div>
                    )}

                    {state === 'success' && (
                        <div className="verify-status-icon success">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </div>
                    )}

                    {state === 'failure' && (
                        <div className="verify-status-icon error">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </div>
                    )}
                </div>

                <h1 className="verify-title">{title}</h1>
                <p className="verify-description">{description}</p>

                {state === 'success' && actionLabel && (
                    <button className="verify-action-btn" onClick={onAction}>
                        {actionLabel}
                    </button>
                )}

                {state === 'failure' && (
                    <a href="/login" className="verify-action-btn" style={{ background: '#f3f4f6', color: '#374151' }}>
                        Back to Login
                    </a>
                )}

                {(state === 'success' || state === 'failure') && (
                    <a href="/" className="verify-secondary-link">
                        Go to Home
                    </a>
                )}
            </div>
        </div>
    );
};

export default DefaultVerifyTemplate;
