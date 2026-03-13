export default function About() {
  return (
    <section className="about-section">
      <div className="about-image">
        <img src="/images/video-thumb.jpg" alt="video Thumbnail" />
      </div>

      <div className="about-text">
        <h2>Detailed Information On What We Do & Who We Are</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers
          eiusmod tempor incididunt ut labore et dolore dolor.
        </p>

        <div className="progress-item">
          <p>SEO Marketing 90%</p>
          <div className="progress-bar">
            <div className="progress-fill fill-90"></div>
          </div>
        </div>

        <div className="progress-item">
          <p>Digital Marketing 80%</p>
          <div className="progress-bar">
            <div className="progress-fill fill-80"></div>
          </div>
        </div>

        <div className="progress-item">
          <p>Social Media Management 95%</p>
          <div className="progress-bar">
            <div className="progress-fill fill-95"></div>
          </div>
        </div>
      </div>
    </section>
  )
}