import "./Button.css";
export function Button(props) {
  console.log(props);

  return (
    <>
      <button className={`btn ${props.size==='large'?'btn-lg':'btn-md'}`} style={{ backgroundColor: props.color }}>
        {props.icon}
        {props.text}
      </button>
    </>
  );
}