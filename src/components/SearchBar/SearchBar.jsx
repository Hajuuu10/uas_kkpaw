import { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(keyword);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword, onSearch]);

  return (
    <input
      type="text"
      className="form-control mb-4"
      placeholder="Cari makanan..."
      value={keyword}
      onChange={(e) => setKeyword(e.target.value)}
    />
  );
}

export default SearchBar;
