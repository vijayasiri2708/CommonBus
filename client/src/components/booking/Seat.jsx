function Seat({
  seat,
  selected,
  booked,
  onClick,
}) {

  let color =
    "bg-gray-200 text-black";

  if (booked)
    color =
      "bg-gray-400 text-white cursor-not-allowed";

  if (selected)
    color =
      "bg-green-500 text-white";

  return (
    <button
      disabled={booked}
      onClick={onClick}
      className={`
        w-14
        h-14
        rounded-lg
        font-semibold
        transition
        hover:scale-105
        ${color}
      `}
    >
      {seat}
    </button>
  );
}

export default Seat;