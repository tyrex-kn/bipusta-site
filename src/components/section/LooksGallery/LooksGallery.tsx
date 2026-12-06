import { Link } from "react-router-dom";
import "./LooksGallery.css"

function LooksGallery() {
  return (
    <div className="looks-gallery-content">
      <div className="looks-gallery__header">
        <h1>LOOKS GALLERY</h1>
        <Link to="/gallery">Full Gallery</Link>
      </div>
      <div>   
        <div className="looks-gallery-section-1">
          <img src="/favicon.svg" className="l-g-img-long" alt="#" />
          <div className="looks-gallery-section-1__block">
            <div>
              <p className="l-g-text-short">Our Men's looks gallery brings together the perfect mix of timeless elegance and modern trends.</p>
              <img src="/favicon.svg" className="l-g-img-square" alt="#" /> 
            </div>
            <p className="l-g-text-long">Our Men's Lookbook strikes the perfect balance between classic elegance and modern trends. From business meetings to weekend escapes and evening events — explore refined outfits that express your personality and elevate your presence. Every piece tells a story of craftsmanship and confidence.</p>
          </div>
        </div>
        <div className="looks-gallery-section-2">
           <img src="/favicon.svg" className="l-g-img-square" alt="#" /> 
           <img src="/favicon.svg" className="l-g-img-square" alt="#" />
           <img src="/favicon.svg" className="l-g-img-square" alt="#" />
        </div>
      </div>
    </div>
  )
}

export default LooksGallery
