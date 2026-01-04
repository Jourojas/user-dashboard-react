function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Buscar perfil..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}

export default SearchBar;
