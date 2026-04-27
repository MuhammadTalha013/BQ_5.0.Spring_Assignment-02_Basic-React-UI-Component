export default function Footer(props) {
  return (
    <footer className="bg-gray-900 text-white py-5 text-center mt-10">
      
      <p className="text-sm">
        © {props.rollNo}
      </p>

      <div className="flex justify-center gap-5 mt-2 text-xs text-gray-300">
        <a href="#" className="hover:text-white">Home</a>
        <a href="#" className="hover:text-white">About</a>
        <a href="#" className="hover:text-white">Contact</a>
      </div>

    </footer>
  );
}