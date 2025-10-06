import React from 'react';

export default function Contact() {
  return (
    <section className="contact container" id="contact">
      <h2>Contact</h2>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Get in touch</h3>
          <p>Email: <a href="mailto:divyashewale9552@gmail.com">divyashewale9552@gmail.com</a></p>
          <p>Phone: +91-9370476578</p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/divya-shewale-aab18426a/">divya-shewale</a></p>
        </div>

        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Thanks! I will contact you soon.'); }}>
          <input placeholder="Your name" required />
          <input placeholder="Your email" required type="email" />
          <textarea placeholder="Message" required rows={5}></textarea>
          <button className="btn primary" type="submit">Send</button>
        </form>
      </div>

      {/* Resume Card Section */}
      <div className="resume-card" style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: '12px', background: 'var(--card)', textAlign: 'center', boxShadow: '0 6px 20px rgba(7,12,20,0.6)' }}>
        <h3 style={{ marginBottom: '1rem' }}>My Resume</h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {/* View Resume */}
          <a
            className="btn resume"
            href="/src/assets/Resume_Divya_11_11.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View Resume
          </a>

          {/* Download Resume */}
          <a
            className="btn download"
            href="/src/assets/Resume_Divya_11_11.pdf"
            download="Divya_Shewale_Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
