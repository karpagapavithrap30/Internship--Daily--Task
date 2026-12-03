
import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Attendance from "./Attendance";
import ProtectedRoute from "./ProtectedRoute";
import Admin from "./Admin";
import Api from "./Services/Api";

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />} />
      <Route path="/login" element={<Login />} />

      <Route path="/Attendance" element={<Attendance />} />

      <Route
        path="/Admin"
        element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
