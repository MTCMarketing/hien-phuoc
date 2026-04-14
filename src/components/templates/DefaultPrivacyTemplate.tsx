import React from 'react';
import './DefaultLegalStyles.css';

export interface LegalTemplateProps {
    title: string;
    lastUpdated: string;
    children: React.ReactNode;
}

const DefaultPrivacyTemplate: React.FC<LegalTemplateProps> = ({ title, lastUpdated, children }) => {
    return (
        <div className="legal-wrapper">
            <div className="legal-container">
                <header className="legal-header">
                    <h1 className="legal-title">{title}</h1>
                    <p className="legal-last-updated">Last Updated: {lastUpdated}</p>
                </header>
                <div className="legal-content">
                    {children}
                </div>
                <footer className="legal-footer">
                    <a href="/" className="legal-back-link">Return to Home</a>
                </footer>
            </div>
        </div>
    );
};

export default DefaultPrivacyTemplate;
