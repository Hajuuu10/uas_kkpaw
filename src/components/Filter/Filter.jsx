function Filter({ categories, selected, setSelected }) {
  return (
    <select
      className="form-select"
      value={selected}
      onChange={(e) => setSelected(e.target.value)}
    >
      <option value="">Semua Kategori</option>

      {categories.map((item) => (
        <option key={item.strCategory} value={item.strCategory}>
          {item.strCategory}
        </option>
      ))}
    </select>
  );
}

export default Filter;
