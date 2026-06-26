export function BackgroundColor({ onColorChange }) {
  return (
    <>
      {["red", "blue", "green", "yellow"].map((c) => (
        <button
          key={c}
          onClick={() => {
            onColorChange(c);
          }}
        >
          {c.toUpperCase()}
        </button>
      ))}
    </>
  );
}
