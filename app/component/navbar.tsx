import Link from "next/link"

export default function Navbar() {
  return (
    <div>
      <div className="top-bar">
        <div className="top-left">
          <span>+000 1234 5678</span>
          <span>infocompany@email.com</span>
          <span>St. London 54th Bull</span>
        </div>
        <div className="top-right">
          <span>fb</span>
          <span>tw</span>
          <span>in</span>
          <span>g+</span>
        </div>
      </div>

      <nav className="navbar">
        <div className="container navbar-container">
          <div className="logo">
            <img src="/images/logo.png" alt="Company Logo" />
          </div>
        </div>
        <div className="nav-links">
          <Link href="/">HOME</Link>
          <Link href="/contact">CONTACT</Link>
        </div>
      </nav>
    </div>
  )
}