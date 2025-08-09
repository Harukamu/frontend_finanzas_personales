import { Outlet } from "react-router-dom";


const Layout = () => {
  return (
    <>
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
