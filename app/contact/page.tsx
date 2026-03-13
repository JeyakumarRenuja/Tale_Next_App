export default function ContactPage() {
  return (
    <section className="contact-page-wrap">
      <div className="contact-layout">
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps?q=Sunny%20Isles%20Beach,%20FL&z=13&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          />
        </div>

        <div className="contact-box">
          <div className="contact-form-area">
            <h2 className="contact-title">
              <span className="title-blue">Contact Us</span> &amp; Get In{" "}
              <span className="title-pink">Touch</span>
            </h2>

            <form className="contact-form-real">
              <div className="double-input">
                <input type="text" placeholder="Your Name..." />
                <input type="text" placeholder="Your Surname..." />
              </div>

              <div className="double-input">
                <input type="email" placeholder="Your E-mail..." />
                <input type="text" placeholder="Subject..." />
              </div>

              <textarea placeholder="Your Message"></textarea>

              <button type="submit">Send Message Now</button>
            </form>
          </div>

          <div className="contact-info-inside">
            <div className="contact-info-item">
              <div className="contact-icon">📞</div>
              <p>010-020-0340</p>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">✉</div>
              <p>info@company.com</p>
              <p>hello@company.com</p>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">📍</div>
              <p>Sunny Isles Beach, FL</p>
              <p>33160, United States</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}