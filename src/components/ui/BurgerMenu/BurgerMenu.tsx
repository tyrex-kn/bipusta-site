import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import "./BurgerMenu.css"

function BurgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handlePointerDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handlePointerDown)
    }
  }, [isOpen])

  const toggleMenu = () => {
    setIsOpen((prev) => !prev)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  const handleNavigate = () => {
    closeMenu()
  }

  return (
    <div className="burger-menu" ref={containerRef}>
      <button
        type="button"
        className="burger-menu__button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={toggleMenu}
      >
        <span className="burger-menu__line" />
        <span className="burger-menu__line" />
        <span className="burger-menu__line" />
      </button>

      {isOpen && (
        <nav className="burger-menu__nav" aria-label="Меню сайта">
          <Link to="/" onClick={handleNavigate}>
            Главная
          </Link>
          <Link to="/shop" onClick={handleNavigate}>
            Магазин
          </Link>
          <Link to="/about" onClick={handleNavigate}>
            О нас
          </Link>
        </nav>
      )}
    </div>
  )
}

export default BurgerMenu
