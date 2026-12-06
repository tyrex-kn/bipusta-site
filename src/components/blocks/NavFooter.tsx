import { Link } from "react-router-dom"
import { footerLinks } from "../../data/footer-links"
import "./NavFooter.css"

function NavFooter() {
  return (
    <div className="navfooter-content">
      {footerLinks.map((group) => (
        <div key={group.title} className="navfooter-list">
          <label>[{group.title}]</label>
          <ul>
            {group.links.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <Link to={link.to}>{link.label}</Link>
                ) : (
                  <span>{link.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default NavFooter
