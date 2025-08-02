import Drawer from "@mui/material/Drawer";
import SidebarMenu from "./SidebarMenu.jsx";

export default function Sidebar({ showSidebar, toggleDrawer }) {
    return (
        <Drawer
            open={showSidebar}
            onClose={toggleDrawer(false)}
            anchor="bottom"
            className="!block lg:!hidden"
        >
            <SidebarMenu toggleDrawer={toggleDrawer} />
        </Drawer>
    );
}
