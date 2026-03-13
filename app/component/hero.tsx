import Image from "next/image"

export default function HomeSection() {
  return (
    <section className="home-section">
      <div className="home-text">
        <h4>SEO DIGITAL AGENCY</h4>
        <div className="home-line"></div>

        <h1>
          Discover More <span>About Us</span>
        </h1>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed doers
          eiusmod tempor incididunt ut labore et dolore.
        </p>

        <div className="home-buttons">
          <button className="btn-primary">Discover More</button>
          <span className="or-text">or</span>
          <button className="btn-secondary">Check Our FAQs</button>
        </div>
      </div>

      <div className="home-image">
        <Image
          src="/images/about-us-image.jpg"
          alt="Home Banner"
          width={600}
          height={500}
        />
      </div>
    </section>
  )
}