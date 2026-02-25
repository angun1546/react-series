const card = {
  width: "500px",
  height: "100px",
  background: "#ebebeb",
};
const img = {
  width: "50%",
  height:"100%"
};
export function Card(t) {
  return (
    <div style={card}>
      <img style={img} src={t.src} />

    </div>
  );
}
