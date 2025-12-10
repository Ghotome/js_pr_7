import React, { useState } from "react";

const SearchComponent = () => {
  const [searchValue, setSearchValue] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchValue(value);

    if (value.length === 0) {
      setResults([]);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("search", value);

      const response = await fetch("/handler.php", {
        method: "POST",
        body: formData,
      });

      const html = await response.text();
      if (html.trim()) {
        setResults([html]);
      } else {
        setResults([]);
      }
    } catch (err) {
      setError("Error searching: " + err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="live-search-container">
      <h3>Пошук турів</h3>
      <form id="searchForm" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          id="search"
          className="form-control"
          placeholder="Введіть назву країни..."
          autoComplete="off"
          value={searchValue}
          onChange={handleSearch}
        />
      </form>
      {error && <div className="error">{error}</div>}
      {results.length > 0 && (
        <div id="display" dangerouslySetInnerHTML={{ __html: results[0] }} />
      )}
    </div>
  );
};

export default SearchComponent;
