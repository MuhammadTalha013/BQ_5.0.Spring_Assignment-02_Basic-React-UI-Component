import Button from "./Button";

export default function Card(props) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden w-full sm:w-72 hover:scale-105 transition duration-300">

      <img
        src={props.image}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">

        {/* Heading */}
        <h2 className="text-xl font-semibold">
          {props.title}
        </h2>

        {/* Paragraph */}
        <p className="text-gray-600 text-sm mt-2 leading-relaxed">
          {props.description}
        </p>

        {/* Extra small info text (NEW) */}
        <p className="text-gray-400 text-xs mt-2">
          {props.subText}
        </p>

        {/* Button */}
        <div className="mt-4">
          <Button text={props.buttonText} bgColor="bg-blue-500" />
        </div>

      </div>
    </div>
  );
}