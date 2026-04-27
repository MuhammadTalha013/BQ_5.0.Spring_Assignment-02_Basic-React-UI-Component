export default function Button(props) {
  return (
    <button
      className={`${props.bgColor} px-4 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition`}
    >
      {props.text}
    </button>
  );
}