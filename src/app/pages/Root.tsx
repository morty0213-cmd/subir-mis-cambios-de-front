import { Outlet } from "react-router";
import { Navigation } from "../components/Navigation";

export function Root() {
  return (
    <div className="dark min-h-screen bg-[#0a0a0f]">
      <Navigation />
      <Outlet />
    </div>
  );
}
