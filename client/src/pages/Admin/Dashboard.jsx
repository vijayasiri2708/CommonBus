import { Link } from "react-router-dom";
import {
  FaBus,
  FaClipboardList,
  FaUsers,
  FaPlusCircle,
} from "react-icons/fa";

function Dashboard() {
  const cards = [
    {
      title: "Manage Buses",
      icon: <FaBus size={35} />,
      color: "bg-blue-600",
      path: "/admin/buses",
    },
    {
      title: "Add New Bus",
      icon: <FaPlusCircle size={35} />,
      color: "bg-green-600",
      path: "/admin/add-bus",
    },
    {
      title: "View Bookings",
      icon: <FaClipboardList size={35} />,
      color: "bg-red-600",
      path: "/admin/bookings",
    },
    {
      title: "Users",
      icon: <FaUsers size={35} />,
      color: "bg-purple-600",
      path: "/admin/users",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-red-600 text-white p-6 shadow-lg">
        <h1 className="text-4xl font-bold">
          CommonBus Admin Dashboard
        </h1>

        <p className="mt-2 text-red-100">
          Manage buses, bookings and users
        </p>
      </div>

      <div className="max-w-7xl mx-auto p-10">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cards.map((card, index) => (
            <Link
              key={index}
              to={card.path}
              className={`${card.color} rounded-2xl text-white p-8 shadow-lg hover:scale-105 transition`}
            >
              <div className="mb-5">
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold">
                {card.title}
              </h2>
            </Link>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;