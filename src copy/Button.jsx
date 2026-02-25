import "./Button.css";
export function Button(t) {
  return (
    <>
      <button className="btn" style={{ background: t.color2, width: t.width, height: t.height }}>
        {t.text}
      </button>
    </>
  );
}
// color2, width, height
