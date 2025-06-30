import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <h1>this is nose</h1>
      <Outlet />
      <h2> this is squint</h2>
    </div>
  );
};

export default Layout;
