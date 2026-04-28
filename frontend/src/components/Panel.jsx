export default function Panel({ title, children }) {
  return (
    <div style={{
      flex: 1,
      border: "1px solid #ccc",
      padding: "10px",
      borderRadius: "8px"
    }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}