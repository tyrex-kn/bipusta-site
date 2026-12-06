import NavFooter from "../blocks/NavFooter"
import SocialMedia from "../blocks/SocialMedia"
import "./Footer.css"

function Footer() {
  return (
    <footer>
      <div className="content-wrapper">
        <div className="nav-section">
          <SocialMedia />
          <NavFooter />
        </div>
        <div className="f-logo-section">
          <span className="logo footer-logo" role="img" aria-label="Bipusta" />
          <p>© 2027 BIPUSTA. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
