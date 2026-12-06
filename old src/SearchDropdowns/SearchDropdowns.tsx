import "./SearchDropdowns.css"

function SearchDropdowns() {
  return (
    <div className="search-dropdowns">
      <button
        type="button"
        className="search-dropdown"
        aria-haspopup="listbox"
        aria-expanded={false}
      >
        <span>Categories</span>
        <div className="search-dropdown-wrapper">
          <span className="search-dropdown__arrow" aria-hidden="true" />
        </div>
      </button>
      <button
        type="button"
        className="search-dropdown"
        aria-haspopup="listbox"
        aria-expanded={false}
      >
        <span>Now Product</span>
        <div className="search-dropdown-wrapper">
          <span className="search-dropdown__arrow" aria-hidden="true" />
        </div>
      </button>
    </div>
  )
}

export default SearchDropdowns
