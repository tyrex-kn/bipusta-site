import "./SearchInput.css"

function SearchInput() {
  return (
    <div className="search-input-wrapper">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        aria-label="Search"
      />
      <div className="search-dropdown-wrapper search-input__arrow">
        <span className="search-dropdown__arrow" aria-hidden="true" />
      </div>
    </div>
  )
}

export default SearchInput
