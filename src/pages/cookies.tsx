import React from 'react';
import DefaultCookieTemplate from '../components/templates/DefaultCookieTemplate';

const CookiePolicyPage = () => {
    return (
        <DefaultCookieTemplate
            title="Cookie Policy"
            lastUpdated="February 6, 2026"
        >
            <section>
                <h2>1. What cookies are</h2>
                <p>Cookies are small text files that are stored on your computer or mobile device when you visit a website. They allow the website to recognize your device and store certain information about your preferences or past actions.</p>
            </section>

            <section>
                <h2>2. Why the site uses them</h2>
                <p>We use cookies for the following purposes:</p>
                <ul>
                    <li><strong>Essential:</strong> To enable you to log in and access secure areas.</li>
                    <li><strong>Functional:</strong> To remember choices you make (like your language) and provide personal features.</li>
                    <li><strong>Performance:</strong> To analyze how visitors use the site and monitor site performance.</li>
                </ul>
            </section>

            <section>
                <h2>3. How users can manage cookies</h2>
                <p>Most web browsers allow you to control cookies through their settings. You can set your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.</p>
            </section>
        </DefaultCookieTemplate>
    );
};

export default CookiePolicyPage;
