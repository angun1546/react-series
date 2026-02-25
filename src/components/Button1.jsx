import "./Button.css";
export function Button1({ size, color, children }) {


  return (
    <>
      <button className={`btn ${props.size === 'large' ? 'btn-lg' : 'btn-md'}`} style={{ backgroundColor: color }}>
        {icon}

      </button>
    </>
  );
}