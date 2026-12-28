export function SearchInput({ value, onChange, placeholder = 'Cari konsep...', ...props }) {
  return (
    <input
      type="search"
      className="form-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      {...props}
    />
  );
}
