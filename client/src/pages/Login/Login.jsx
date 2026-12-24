
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash, FaUser, FaUserShield } from "react-icons/fa";
import { loginUser } from "../../services/api";

function Login() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedRole) {
      alert("Please select User Login or Admin Login");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser({
        ...formData,
        role: selectedRole,
      });

      if (response.success) {
        localStorage.setItem("token", response.token);

        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );

        alert("Login Successful");

        navigate("/");
      }
    } catch (error) {
      alert(
        error.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-red-600 mb-3">
          CommonBus
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Welcome Back! Please Login
        </p>

        {!selectedRole ? (
          <>
            <h2 className="text-xl font-bold text-center mb-6">
              Select Login Type
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <button
                type="button"
                onClick={() => setSelectedRole("user")}
                className="border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 rounded-2xl p-6 flex flex-col items-center gap-3 transition"
              >
                <FaUser size={35} className="text-red-600" />

                <span className="font-semibold">
                  User Login
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("admin")}
                className="border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 rounded-2xl p-6 flex flex-col items-center gap-3 transition"
              >
                <FaUserShield size={35} className="text-red-600" />

                <span className="font-semibold">
                  Admin Login
                </span>
              </button>

            </div>
          </>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold text-red-600">
                {selectedRole === "user"
                  ? "User Login"
                  : "Admin Login"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole("");
                  setFormData({
                    email: "",
                    password: "",
                  });
                }}
                className="text-sm text-blue-600 hover:underline"
              >
                Change
              </button>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div>
                <label className="block mb-2 font-semibold">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl p-3 pr-12 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? (
                      <FaEyeSlash size={20} />
                    ) : (
                      <FaEye size={20} />
                    )}
                  </button>

                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

            </form>
          </>
        )}

        <p className="text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-600 font-semibold"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
