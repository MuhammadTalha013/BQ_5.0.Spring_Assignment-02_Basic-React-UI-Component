export default function Navbar(props) {
  return (
    <nav className="flex flex-col sm:flex-row justify-between items-center px-6 py-4 bg-gray-900 text-white shadow-md">
      
      <h1 className="text-2xl font-bold tracking-wide">
        {props.logo}
      </h1>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mt-3 sm:mt-0 text-sm">
        <a className="hover:text-blue-400 transition" href="#">{props.link1}</a>
        <a className="hover:text-blue-400 transition" href="#">{props.link2}</a>
        <a className="hover:text-blue-400 transition" href="#">{props.link3}</a>
      </div>
    </nav>
  );
}