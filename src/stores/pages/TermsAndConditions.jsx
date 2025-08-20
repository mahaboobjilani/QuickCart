import React from 'react';
import '../styles/TermsAndConditions.css'; // Optional: External CSS file for styling

const TermsAndConditions = () => {
  return (
    <div className="terms-container">
      <h1>Terms and Conditions</h1>
      <p><strong>Effective Date:</strong> [24/06/2025]</p>

      <section>
        <h2>1. Use of the Site</h2>
        <p>
          You must be at least 18 years old to use this website. By accessing or using our site, 
          you agree to comply with all applicable laws and these terms.
        </p>
      </section>

      <section>
        <h2>2. User Account</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account credentials. 
          You agree to accept responsibility for all activities that occur under your account.
        </p>
      </section>

      <section>
        <h2>3. Product Information</h2>
        <p>
          We make every effort to ensure product details and pricing are accurate, but we do not warrant 
          that all information is error-free or current. We reserve the right to modify content at any time.
        </p>
      </section>

      <section>
        <h2>4. Orders and Payments</h2>
        <p>
          By placing an order, you confirm that all information provided is true and accurate. 
          We reserve the right to cancel or refuse any order for any reason.
        </p>
      </section>

      <section>
        <h2>5. Shipping and Delivery</h2>
        <p>
          Delivery timelines are estimates and may vary. We are not responsible for delays due to external factors.
        </p>
      </section>

      <section>
        <h2>6. Returns and Refunds</h2>
        <p>
          Returns are accepted within [X] days of purchase. Please refer to our Return Policy for detailed instructions.
        </p>
      </section>

      <section>
        <h2>7. Intellectual Property</h2>
        <p>
          All content, including images, text, and code (React components), is owned by or licensed to 
          [Your Company Name] and is protected under intellectual property laws.
        </p>
      </section>

      <section>
        <h2>8. Prohibited Conduct</h2>
        <ul>
          <li className='li-text'>No unauthorized access or use of the site.</li>
          <li className='li-text'>No distribution of malware or harmful content.</li>
          <li className='li-text'>No scraping or data mining without consent.</li>
        </ul>
      </section>

      <section>
        <h2>9. Limitation of Liability</h2>
        <p>
          [Your Company Name] shall not be liable for any indirect or consequential damages resulting 
          from your use of the website or the purchase of any products.
        </p>
      </section>

      <section>
        <h2>10. Governing Law</h2>
        <p>
          These terms are governed by the laws of [Your State/Country], and any disputes shall be resolved 
          in accordance with such laws.
        </p>
      </section>

      <section>
        <h2>11. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us at:
          <br />
          Email: support@yourdomain.com <br />
          Phone: +1 (123) 456-7890
        </p>
      </section>
    </div>
  );
};

export default TermsAndConditions;
