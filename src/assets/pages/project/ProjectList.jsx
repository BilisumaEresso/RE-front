import { useState } from "react";
import {
  PlusCircle,
  HardHat,
  MapPin,
  Calendar,
  Coins,
  Folder,
  Search,
  Filter,
  Eye,
  Edit,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProjectList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "City Center Office Tower",
      description:
        "A modern 25-story office tower featuring sustainable design and smart building technology.",
      category: "main",
      location: "123 Business District, Downtown",
      startDate: "2024-03-01",
      endDate: "2024-12-31",
      status: "In Progress",
      cost: 25000000,
    },
    {
      id: 2,
      title: "Residential Complex",
      description:
        "Luxury apartment building with modern amenities and green spaces.",
      category: "main",
      location: "456 Residential Area, Uptown",
      startDate: "2024-01-15",
      endDate: "2024-11-30",
      status: "Completed",
      cost: 18000000,
    },
    {
      id: 3,
      title: "Shopping Mall Renovation",
      description:
        "Complete renovation and modernization of existing shopping mall.",
      category: "subContractor",
      location: "789 Commercial Street, Midtown",
      startDate: "2024-06-01",
      endDate: "2024-12-15",
      status: "Upcoming",
      cost: 12000000,
    },
  ]);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-500/20 text-green-400";
      case "In Progress":
        return "bg-orange-500/20 text-orange-400";
      case "Upcoming":
        return "bg-gray-500/20 text-gray-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const getCategoryText = (category) => {
    return category === "main" ? "Main Contractor" : "Subcontractor";
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-10 px-6">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <HardHat className="w-8 h-8 text-orange-400" />
          <h1 className="text-3xl font-bold text-white">Projects</h1>
        </div>
        <button
          onClick={() => navigate("add")}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          Add Project
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-500/50  border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 w-fit bg-gray-500/50  border-gray-600 rounded-lg text-white focus:outline-none focus:border-orange-500"
        >
          <option value="all">All Status</option>
          <option value="Upcoming">Upcoming</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-1000/40 backdrop-blur-md rounded-xl p-6 border-blue-900/40 hover:border-orange-400/50 hover:bg-gray-800/60 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-xl font-semibold text-white flex-1 pr-2">
                {project.title}
              </h2>
              <span
                className={`px-3 py-1 text-xs rounded-full ${getStatusColor(
                  project.status
                )}`}
              >
                {project.status}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Project Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Folder className="w-4 h-4" />
                <span>{getCategoryText(project.category)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{project.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>
                  {formatDate(project.startDate)} -{" "}
                  {formatDate(project.endDate)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Coins className="w-4 h-4" />
                <span>{formatCurrency(project.cost)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => navigate(`${project.id}`)}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition-all text-sm"
              >
                <Eye className="w-4 h-4" />
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center text-gray-400 mt-20">
          <HardHat className="w-16 h-16 mx-auto mb-4 text-gray-500" />
          <p className="text-lg">No projects found</p>
          <p className="text-sm mt-2">
            Try adjusting your search or add a new project
          </p>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
