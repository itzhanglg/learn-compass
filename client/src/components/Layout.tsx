import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Outlet />
    </div>
  );
};

export default Layout;
