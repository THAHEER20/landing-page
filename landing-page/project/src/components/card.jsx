import "../index.css";

function Card({ tag, title, children }) {
  return (
    <div className="card">
      {tag && <span className="card-tag">{tag}</span>}
      {title && <h3>{title}</h3>}
      {children && <p>{children}</p>}
    </div>
  );
}

export default Card;
