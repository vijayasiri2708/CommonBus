import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

// Booking Pages
import Booking from "./pages/Booking/Booking";
import BookingSuccess from "./pages/BookingSuccess/BookingSuccess";

// User Dashboard Pages
import Dashboard from "./pages/Dashboard/Dashboard";
import Profile from "./pages/Dashboard/Profile";
import MyBookings from "./pages/Dashboard/MyBookings";

// Admin Pages
import AdminDashboard from "./pages/Admin/Dashboard";
import ManageBuses from "./pages/Admin/ManageBuses";
import AddBus from "./pages/Admin/AddBus";
import EditBus from "./pages/Admin/EditBus";
import ViewBookings from "./pages/Admin/ViewBookings";
import Users from "./pages/Admin/Users";

// Protected Route
import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <Users />
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Booking */}

      <Route
        path="/booking"
        element={
          <ProtectedRoute>
            <Booking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/booking-success"
        element={
          <ProtectedRoute>
            <BookingSuccess />
          </ProtectedRoute>
        }
      />

      {/* User Dashboard */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
      />

      {/* Admin Dashboard */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/buses"
        element={
          <ProtectedRoute>
            <ManageBuses />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/add-bus"
        element={
          <ProtectedRoute>
            <AddBus />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/edit-bus/:id"
        element={
          <ProtectedRoute>
            <EditBus />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute>
            <ViewBookings />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App; 