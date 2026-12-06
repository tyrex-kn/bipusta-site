import ProductGallery from "../../components/blocks/ProductGallery"
import { type ProductData } from "../../data/itemData"

function ProductPage({ data }: { data: ProductData }) {
  return (
    <div className="product-page-content">
      <div className="p-p__item-content">
        <ProductGallery />
        <div className="p-p____text-block">
          <h1>{data.name}</h1>
          <div className="p-p____category">
            {data.categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
          <div className="p-p____size">
            
          </div>
          <div className="p-p____characteristic">
            <ul className="p-p____characteristic-list">
            {data.characteristic.map((char, index) => (
              <li key={index}>
                <span>{char.label}</span>
                <span>{char.value}</span>
              </li>
            ))}
            </ul>
          </div>
          <div className="p-p____description">{data.description}</div>
          <div className="p-p____price">{data.price}</div>
        </div>
      </div>
    </div>
  )
}

export default ProductPage
