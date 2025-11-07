import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Bot,
  User,
  LogIn,
  UserPlus,
  Info,
  UserCircle,
  Bell,
  Home,
  Phone, // Add Phone icon
} from "lucide-react";

const PublicNavbar = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Navigation items for public pages
  const navItems = [
    {
      path: "/welcome",
      label: "Welcome",
      show: true,
      icon: <Home className="w-4 h-4" />,
    },
    {
      path: "/login",
      label: "Login",
      show: true,
      icon: <LogIn className="w-4 h-4" />,
    },
    {
      path: "/signup",
      label: "Sign Up",
      show: true,
      icon: <UserPlus className="w-4 h-4" />,
    },
    {
      path: "/about-us",
      label: "About",
      show: true,
      icon: <Info className="w-4 h-4" />,
    },
    {
      path: "/contact-us",
      label: "Contact",
      show: true,
      icon: <Phone className="w-4 h-4" />,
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
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                alt="Your Company"
                className="h-8 w-auto"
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
            

            {/* Get Started Button */}
            <button
              onClick={() => navigate("/signup")}
              className="hidden sm:flex bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-2 text-sm font-medium transition-all duration-200 rounded shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 ml-3"
            >
              Get Started
            </button>

            {/* Profile icon - Clickable */}
            <div
              onClick={() => navigate("/login")}
              className="relative ml-3 cursor-pointer hover:opacity-80 transition-opacity group"
              title="Go to Login"
            >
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
          className="fixed inset-0 bg-black bg-opacity-60 transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>

        {/* Side Panel */}
        <div className="fixed inset-y-0 left-0 w-80 max-w-[80vw] bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-600 bg-gray-800/80">
              <div className="flex items-center">
                <img
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  alt="Your Company"
                  className="h-8 w-auto mr-3"
                />
                <span className="text-white font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Menu
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-gray-700 transition-colors"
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

            {/* Guest Profile Section */}
            <div
              onClick={() => {
                navigate("/login");
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-3 p-4 border-b border-gray-600 hover:bg-gray-700/50 cursor-pointer transition-colors bg-gray-750"
            >
              <div className="relative">
                <div className="size-14 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center border-2 border-gray-500 shadow-lg">
                  <UserCircle className="size-8 text-gray-200" />
                </div>
                <div className="absolute bottom-0 right-0 size-3 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full border-2 border-gray-800 shadow-sm"></div>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
                  Guest User
                </p>
                <p className="text-gray-400 text-sm">
                  Welcome to our platform!
                </p>
              </div>
              <User className="w-5 h-5 text-gray-400" />
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-4 bg-gray-800/30">
              <div className="space-y-2 px-3">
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
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
