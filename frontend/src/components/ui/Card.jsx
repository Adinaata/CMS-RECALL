export function Card({ children, accent = false, className = '', ...props }) {
  return (
    <div
      className={`card ${accent ? 'card-accent-top' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
