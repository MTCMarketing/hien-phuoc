import React from 'react';
import DefaultTermsTemplate from '../components/templates/DefaultTermsTemplate';

const TermsPage = () => {
    return (
        <DefaultTermsTemplate
            title="Terms of Service"
            lastUpdated="February 6, 2026"
        >
            <section>
                <h2>1. Use of service</h2>
                <p>Welcome to our platform. By accessing or using our services, you agree to be bound by these terms. If you disagree with any part of the terms, you may not access the service.</p>
            </section>

            <section>
                <h2>2. User responsibilities</h2>
                <p>You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer.</p>
                <ul>
                    <li>Providing accurate information</li>
                    <li>Not using the service for any illegal purpose</li>
                    <li>Not attempting to interfere with the proper working of the service</li>
                </ul>
            </section>

            <section>
                <h2>3. Limitation of liability</h2>
                <p>In no event shall the Buddhist Institute, nor its directors, employees, or agents, be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.</p>
            </section>

            <section>
                <h2>4. Changes to terms</h2>
                <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice before any new terms taking effect.</p>
            </section>

            <section>
                <h2>5. Contact information</h2>
                <p>For any questions regarding these Terms, please contact us:</p>
                <p><strong>Email:</strong> terms@example.com</p>
                <p><strong>Support:</strong> support@example.com</p>
            </section>
        </DefaultTermsTemplate>
    );
};

export default TermsPage;
