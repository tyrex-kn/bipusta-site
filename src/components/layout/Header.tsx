import { Link } from "react-router-dom"
import {
  BurgerMenu,
  // CartButton,
  // LoginButton,
  // SearchDropdowns,
  // SearchInput,
  // SearchTags,
} from "../ui"
import "./Header.css"

function Header() {
  return (
    <header>
      <div className="content-wrapper">
        <div className="h-logo-section">
          <div className="h-nav-block">
            <BurgerMenu />
            <span>Men</span>
            <span>Women</span>
            <span>Accessories</span>
          </div>
          <Link to="/">
            <span className="logo header-logo" role="img" aria-label="Bipusta" />
          </Link>
          <div className="h-user-block">
            <span className="search-ico" role="img" aria-label="Search" />
            <span className="user-ico" role="img" aria-label="Account" />
            {/* <Link className="h-link" to="/about">About</Link> */}
            <span>Favorites [0]</span>
            <span>Cart [0]</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
