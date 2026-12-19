import SearchInput from "../ui/SearchInput";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";

function TravellerCard({
  title,
  from,
  to,
  onFromChange,
  onToChange,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-3xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-red-600 mb-6">
        {title}
      </h3>

      <div className="grid md:grid-cols-2 gap-6">
        <SearchInput
          label="Boarding Point"
          placeholder="Search boarding city..."
          icon={<FaMapMarkerAlt />}
          value={from}
          onChange={onFromChange}
        />

        <SearchInput
          label="Destination"
          placeholder="Search destination city..."
          icon={<MdLocationOn />}
          value={to}
          onChange={onToChange}
        />
      </div>
    </div>
  );
}

export default TravellerCard;