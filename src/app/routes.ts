import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { Creators } from "./pages/Creators";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Profile } from "./pages/Profile";
import { Login } from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "dashboard", Component: Dashboard },
      { path: "creators", Component: Creators },
      { path: "project/:id", Component: ProjectDetail },
      { path: "profile/:username", Component: Profile },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
]);
