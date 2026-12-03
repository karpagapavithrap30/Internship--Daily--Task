import {outlet} from "react-router-dom";
import Navbar from "./Navbar";
import ProfileSection from "./Pages/ProfileSection";
function DashboardLayout() {
  return (
    <div>
      <Navbar username="John Doe" />
      <ProfileSection />
      <outlet />
    </div>
  );
}