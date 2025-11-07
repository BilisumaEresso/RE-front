import { Outlet } from "react-router-dom";
import PublicNavbar from "../PublicNavbar";
import Footer from "../Footer";
import FloatingChatBot from "../FloatingBot";
import { ToastProvider } from "../ToastProvider";

const PublicLayout = () => {
  return (
    <div className="min-h-screen">
      
      <PublicNavbar />
      <main className="min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>
      <FloatingChatBot/>
      <Footer />
      <ToastProvider/>
    </div>
  );
};

export default PublicLayout;
