export function Badge({ status = 'learning', children }) {
  const label = children || status;
  return <span className={`badge badge-${status}`}>{label}</span>;
}
