import "./ItemCard.css"
import imgUrl from "../../../assets/imgtest.png";
import { Link } from "react-router-dom";

function ItemCard() {
  return (
    <Link to="/product_page.test">
    <div className="item-card-content">
      <img src={imgUrl} className="item-card__img" alt="image" />
      <div className="item-card__text">
        <h3>Item Card Name</h3>
        <span>$ 60.50</span>
      </div>
    </div>
    </Link>
  )
}

export default ItemCard