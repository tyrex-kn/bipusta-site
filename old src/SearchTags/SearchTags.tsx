import Button from "../../src/components/ui/Button/Button"
import "./SearchTags.css"

const tags = ["Men", "Women", "Footwear", "Coats"]

function SearchTags() {
  return (
    <div className="search-tags">
      {
        tags.map((tag)=>(
          <Button variant="secondary">{tag}</Button>
        ))
      }
    </div>
    
  )
}

export default SearchTags

/*
<ul className="search-tags">
      {tags.map((tag) => (
        <li key={tag}>
          <button type="button" className="search-tag">
            {tag}
          </button>
        </li>
      ))}
    </ul>
*/