
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FaBusAlt, FaUserCircle } from "react-icons/fa";
import Button from "../ui/Button";

const navItems = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "My Bookings",
    path: "/my-bookings",
    role: "user",
  },
  {
    name: "My Profile",
    path: "/profile",
    role: "user",
  },
  {
    name: "Admin Dashboard",
    path: "/admin",
    role: "admin",
  },
];

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!localStorage.getItem("token");
  const isAdmin = user?.role === "admin";

  const visibleNavItems = navItems.filter(
    (item) => !item.role || item.role === user?.role
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully");

    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="bg-red-600 text-white p-2 rounded-xl">
            <FaBusAlt className="text-2xl" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-red-600">
              CommonBus
            </h1>

            <p className="text-xs text-gray-500">
              Travel Together
            </p>
          </div>
        </Link>

        {/* Navigation */}

        <nav className="hidden md:flex items-center gap-8">

          {visibleNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-medium transition duration-300 ${isActive
                  ? "text-red-600"
                  : "text-gray-700 hover:text-red-600"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

        </nav>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {isLoggedIn ? (
            <>
              <span className="font-semibold text-gray-700">
                👋 Hi, {user?.name}
              </span>

              <Button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button className="bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 hover:text-black">
                  Login
                </Button>
              </Link>

              <Link to="/register">
                <Button>
                  Register
                </Button>
              </Link>
            </>
          )}

          <button
            onClick={() => navigate("/dashboard")}
            className="text-3xl text-gray-600 hover:text-red-600 transition duration-300"
          >
            <FaUserCircle />
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;