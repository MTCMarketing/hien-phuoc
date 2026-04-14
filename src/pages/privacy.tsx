import React from 'react';
import DefaultPrivacyTemplate from '../components/templates/DefaultPrivacyTemplate';

const PrivacyPage = () => {
    return (
        <DefaultPrivacyTemplate
            title="Privacy Policy"
            lastUpdated="February 6, 2026"
        >
            <section>
                <h2>1. Data we collect</h2>
                <p>We collect information you provide directly to us, such as when you create an account, fill out a form, or communicate with us.</p>
                <ul>
                    <li>Contact information (e.g., name, email address)</li>
                    <li>Professional information (e.g., job title, company)</li>
                    <li>Usage data and preferences</li>
                </ul>
            </section>

            <section>
                <h2>2. How we use data</h2>
                <p>We use the information we collect to operate, maintain, and provide the features of the service, to communicate with you, and to improve our offerings.</p>
            </section>

            <section>
                <h2>3. Cookies</h2>
                <p>We use cookies and similar technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.</p>
            </section>

            <section>
                <h2>4. Third-party services</h2>
                <p>We may employ third-party companies and individuals to facilitate our service, provide the service on our behalf, perform service-related services, or assist us in analyzing how our service is used.</p>
            </section>

            <section>
                <h2>5. Contact information</h2>
                <p>If you have any questions about this Privacy Policy, please contact us at:</p>
                <p><strong>Email:</strong> privacy@example.com</p>
                <p><strong>Address:</strong> 123 Buddhist Institute Lane, Dharma City, ST 12345</p>
            </section>
        </DefaultPrivacyTemplate>
    );
};

export default PrivacyPage;
