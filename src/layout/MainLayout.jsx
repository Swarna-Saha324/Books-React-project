import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function MainLayout() {
  return (
    <div>
        
      <Navbar></Navbar>
      <Outlet />
    </div>
  );
}
export default MainLayout;