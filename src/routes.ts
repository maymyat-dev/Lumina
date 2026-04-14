import { createBrowserRouter } from "react-router";
import Dashboard from "@/pages/Dashboard";
import Projects from "@/pages/Projects";
import Tasks from "@/pages/Tasks";
import Analytics from "@/pages/Analytics";
import Team from "@/pages/Team";
import RootLayout from "@/components/Layout/RootLayout";



const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            { index: true, Component: Dashboard },
            { path: "projects", Component: Projects },
            { path: "tasks", Component: Tasks },
            { path: "analytics", Component: Analytics },
            { path: "team", Component: Team}
        ]
    }
])

export default router;