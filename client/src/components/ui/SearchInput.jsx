import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import cities from "../../data/cities";

function SearchInput({
  label,
  placeholder,
  icon,
  value,
  onChange,
}) {
  const [search, setSearch] = useState(value || "");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    setSearch(value || "");
  }, [value]);

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(search.toLowerCase())
  );

  const selectCity = (city) => {
    setSearch(city);
    onChange(city);
    setShowDropdown(false);
  };

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>

      <div className="flex items-center bg-white border border-gray-300 rounded-2xl px-4 py-3 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200 transition">
        <span className="text-red-500 text-lg mr-3">
          {icon}
        </span>

        <input
          type="text"
          placeholder={placeholder}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            onChange(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          className="w-full outline-none"
        />

        <FaSearch className="text-gray-400" />
      </div>

      {showDropdown && search.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border max-h-60 overflow-y-auto z-50">
          {filteredCities.length > 0 ? (
            filteredCities.map((city) => (
              <div
                key={city}
                onClick={() => selectCity(city)}
                className="px-5 py-3 hover:bg-red-50 cursor-pointer transition"
              >
                <div className="font-medium">{city}</div>

                <div className="text-xs text-gray-500">
                  Bus Boarding Point
                </div>
              </div>
            ))
          ) : (
            <div className="p-4 text-gray-500">
              No matching city found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchInput;