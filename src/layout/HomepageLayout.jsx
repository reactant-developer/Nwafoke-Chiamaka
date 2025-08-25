import { Outlet } from "react-router-dom";
import NavBar from "../global/NavBar";

const HomepageLayout = () => {
  return (
    <div>
      <NavBar />
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default HomepageLayout;
