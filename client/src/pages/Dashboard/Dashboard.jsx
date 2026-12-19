import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-4xl font-bold mb-10">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        <Link
          to="/profile"
          className="bg-red-600 text-white rounded-3xl p-8 text-center text-2xl font-bold"
        >
          My Profile
        </Link>

        <Link
          to="/my-bookings"
          className="bg-blue-600 text-white rounded-3xl p-8 text-center text-2xl font-bold"
        >
          My Bookings
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;