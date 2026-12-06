import { useEffect, useRef, useState } from "react"
import Button from "../Button/Button"
import "./CartButton.css"

function CartButton() {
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

  return (
    <div className="cart-menu" ref={containerRef}>
      <Button
        variant="secondary"
        className="cart-button"
        aria-label="Корзина"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
      C
      </Button>

      {isOpen && (
        <div
          className="cart-popup"
          role="dialog"
          aria-labelledby="cart-popup-title"
        >
          <div className="cart-popup__header">
            <h2 id="cart-popup-title" className="cart-popup__title">
              Корзина
            </h2>
            <button
              type="button"
              className="cart-popup__close"
              aria-label="Закрыть корзину"
              autoFocus
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>
          <p className="cart-popup__empty">Корзина пока пуста</p>
        </div>
      )}
    </div>
  )
}

export default CartButton


