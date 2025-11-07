import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Hammer,
  Shield,
  Award,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Hammer className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">[Your Name]</h3>
              <span className="text-orange-400 text-sm font-semibold">
                | Professional Subcontractor
              </span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Quality construction services with over 5 years of experience.
              Licensed, insured, and committed to excellence in every project.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-green-400" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4 text-yellow-400" />
                <span>5-Star Rated</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <div className="space-y-2">
              <NavLink
                to="/"
                className="block text-gray-300 hover:text-orange-400 transition-colors"
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className="block text-gray-300 hover:text-orange-400 transition-colors"
              >
                About Me
              </NavLink>
              <NavLink
                to="/services"
                className="block text-gray-300 hover:text-orange-400 transition-colors"
              >
                Services
              </NavLink>
              <NavLink
                to="/projects"
                className="block text-gray-300 hover:text-orange-400 transition-colors"
              >
                My Work
              </NavLink>
              <NavLink
                to="/contact"
                className="block text-gray-300 hover:text-orange-400 transition-colors"
              >
                Contact
              </NavLink>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Get In Touch
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-4 h-4 text-orange-400" />
                <div>
                  <p className="font-medium">(555) 123-4567</p>
                  <p className="text-sm text-gray-400">
                    Call for free estimate
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-4 h-4 text-orange-400" />
                <div>
                  <p className="font-medium">yourname@email.com</p>
                  <p className="text-sm text-gray-400">Quick response</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-orange-400" />
                <div>
                  <p className="font-medium">[Your City, State]</p>
                  <p className="text-sm text-gray-400">
                    Service area: 50-mile radius
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Clock className="w-4 h-4 text-orange-400" />
                <div>
                  <p className="font-medium">Mon-Fri: 7am-6pm</p>
                  <p className="text-sm text-gray-400">
                    Emergency service available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Services Offered */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <h4 className="text-lg font-semibold text-white mb-4 text-center">
            Services Offered
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
            {[
              "Framing",
              "Electrical",
              "Plumbing",
              "Drywall",
              "Renovations",
              "Repairs",
            ].map((service) => (
              <div key={service} className="bg-gray-800 rounded-lg py-2 px-3">
                <span className="text-gray-300 text-sm">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} [Your Name]. All rights reserved.
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2 bg-gray-800 rounded-full px-3 py-1">
              <Shield className="w-3 h-3 text-green-400" />
              <span className="text-gray-300 text-xs">Licensed</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-800 rounded-full px-3 py-1">
              <Shield className="w-3 h-3 text-blue-400" />
              <span className="text-gray-300 text-xs">Insured</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-800 rounded-full px-3 py-1">
              <Award className="w-3 h-3 text-yellow-400" />
              <span className="text-gray-300 text-xs">5-Star Rated</span>
            </div>
          </div>

          {/* Legal Links */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <a
              href="/privacy"
              className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
