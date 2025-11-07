import { Navigate, Outlet } from "react-router-dom";
import PrivateNavbar from "../PrivateNavbar";
import { useAuth } from "../context/AuthContext";
import Footer from "../Footer";
import FloatingChatBot from "../FloatingBot";
import { ToastProvider } from "../ToastProvider";

const PrivateLayout = () => {
  const auth = useAuth();

  // If no auth context or user not authenticated, redirect to login
  if (!auth) {
    return <Navigate to="/welcome" />;
  }

  return (
    <div className="min-h-screen">
      <PrivateNavbar />
      <main className="min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>
      <FloatingChatBot />
      <Footer />
      <ToastProvider/>
    </div>
  );
};

export default PrivateLayout;
