/* eslint-disable no-undef */
/* eslint-disable react/prop-types */


function Search({search,setSearch}) {
  return (
    <div className="search-engine">
      <input 
      type="text"
      className="city-search"
      placeholder="Enter city name"
      name="search"
      value={search}
      onChange={(event)=>setSearch(event.target.value)} />
      <button onClick={handleSearch}>
        search
      </button>
    </div>
  )
}

export default Search
