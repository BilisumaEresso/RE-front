// src/components/PrivateNavbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "./context/AuthContext";
import { useState } from "react";
import {
  Bot,
  User,
  Settings,
  Users,
  LayoutDashboard,
  Folder,
  Bell,
  Info,
  UserCircle,
} from "lucide-react";

const PrivateNavbar = () => {
  const { auth, logout } = useAuth(); // Get logout from context
  const role = auth?.role || 3;
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout(); // Use the context logout function
    toast.success("Logged out successfully!");
  };

  const getRoleBadge = (role) => {
    const roleConfig = {
      1: {
        label: "Super Admin",
        color: "bg-purple-100 text-purple-800 border-purple-200",
      },
      2: { label: "Admin", color: "bg-blue-100 text-blue-800 border-blue-200" },
      3: { label: "User", color: "bg-gray-100 text-gray-800 border-gray-200" },
    };
    return roleConfig[role] || roleConfig[3];
  };

  const roleBadge = getRoleBadge(role);

  // Navigation items with icons
  const navItems = [
    {
      path: "/",
      label: "Dashboard",
      show: true,
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      path: "/project",
      label: "Projects",
      show: true,
      icon: <Folder className="w-4 h-4" />,
    },
    {
      path: "/user",
      label: "Users",
      show: true,
      icon: <Users className="w-4 h-4" />,
    },
    {
      path: "/setting",
      label: "Settings",
      show: true,
      icon: <Settings className="w-4 h-4" />,
    },
    {
      path: "/about",
      label: "About Us",
      show: true,
      icon: <Info className="w-4 h-4" />,
    },
  ];

  const navLinkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
      isActive
        ? "bg-gray-950/50 text-white"
        : "text-gray-300 hover:bg-white/5 hover:text-white"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block rounded-md px-4 py-3 text-base font-medium transition-colors flex items-center gap-3 ${
      isActive
        ? "bg-gray-700 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <nav className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500"
            >
              <span className="absolute -inset-0.5"></span>
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-6"
                  aria-hidden="true"
                >
                  <path
                    d="M6 18L18 6M6 6l12 12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-6"
                  aria-hidden="true"
                >
                  <path
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Logo and navigation */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <img
                src="/Gemini_Generated_Image_wgcnkpwgcnkpwgcn.png"
                alt="Your Company"
                className="h-12 ml-3 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                {navItems
                  .filter((item) => item.show)
                  .map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={navLinkClass}
                    >
                      {item.icon}
                      {item.label}
                    </NavLink>
                  ))}
              </div>
            </div>
          </div>

          {/* Right side - Notifications and Profile */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            {/* Role Badge */}
            <div
              className={`hidden sm:flex px-2 py-1 rounded-full border text-xs font-medium ${roleBadge.color} mr-4`}
            >
              {roleBadge.label}
            </div>

            {/* User Info */}
            <div className="hidden sm:flex items-center mr-4">
              <span className="text-gray-300 text-sm">
                Welcome, {auth?.name || "User"}
              </span>
            </div>

            {/* Notifications */}
            <button
              type="button"
              className="relative rounded-full p-2 text-gray-400 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
            >
              <span className="absolute -inset-1.5"></span>
              <span className="sr-only">View notifications</span>
              <Bell className="size-5" />
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="hidden sm:flex bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 text-xs font-medium transition-all duration-200 rounded shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 ml-2"
            >
              Logout
            </button>

            {/* Profile icon - Clickable */}
            <div
              onClick={() => navigate("/profile")}
              className="relative ml-3 cursor-pointer hover:opacity-80 transition-opacity group"
              title="Go to Profile"
            >
              <div className="size-10 rounded-full bg-gray-700 flex items-center justify-center border-2 border-gray-600 group-hover:border-gray-500 transition-colors">
                <UserCircle className="size-6 text-gray-300" />
              </div>
              {/* Online indicator */}
              <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Side Menu */}
      <div
        className={`fixed inset-0 z-50 sm:hidden ${
          isMobileMenuOpen ? "block" : "hidden"
        }`}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>

        {/* Side Panel */}
        <div className="fixed inset-y-0 left-0 w-80 max-w-[80vw] bg-gray-800 shadow-xl transform transition-transform duration-300 ease-in-out">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <div className="flex items-center">
                <img
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  alt="Your Company"
                  className="h-8 w-auto mr-3"
                />
                <span className="text-white font-semibold">Menu</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-gray-700"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-6"
                  aria-hidden="true"
                >
                  <path
                    d="M6 18L18 6M6 6l12 12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* User Profile Section */}
            <div
              onClick={() => {
                navigate("/profile");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 p-4 border-b border-gray-700 hover:bg-gray-700 cursor-pointer transition-colors"
            >
              <div className="relative">
                <div className="size-14 rounded-full bg-gray-700 flex items-center justify-center border-2 border-gray-600">
                  <UserCircle className="size-8 text-gray-300" />
                </div>
                <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{auth?.name || "User"}</p>
                <p className="text-gray-400 text-sm">{roleBadge.label}</p>
              </div>
              <User className="w-5 h-5 text-gray-400" />
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-1 px-3">
                {navItems
                  .filter((item) => item.show)
                  .map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={mobileNavLinkClass}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.icon}
                      {item.label}
                    </NavLink>
                  ))}
              </div>
            </div>

            {/* Footer with Logout */}
            <div className="border-t border-gray-700 p-4">
              <button
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-3 text-sm font-medium transition-all duration-200 rounded shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 flex items-center justify-center gap-2"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="size-4"
                >
                  <path
                    d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PrivateNavbar;
