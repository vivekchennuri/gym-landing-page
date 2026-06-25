function PlanCard(props) {
  return (
    <div className="bg-gray-900 p-8 rounded-lg text-center h-72 flex flex-col justify-between">
      <h3 className="text-2xl font-bold mb-4">
        {props.name}
      </h3>

      <p className="text-4xl font-bold text-red-500 mb-4">
        ₹{props.price}
      </p>

      <p>{props.features}</p>
    </div>
  );
}
export default PlanCard;