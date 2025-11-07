import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  HardHat,
  MapPin,
  Calendar,
  Coins,
  Folder,
  FileText,
  Image,
  ArrowLeft,
  Edit,
  Trash2,
  Download,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  Building,
  User,
  Phone,
  Mail,
  PlusCircle,
} from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState(null);

  // Mock data - in real app, this would come from an API
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockProject = {
        id: id,
        title: "City Center Office Tower",
        category: "main",
        location: "123 Business District, Downtown",
        startDate: "2024-03-01",
        endDate: "2024-12-31",
        status: "In Progress",
        cost: 25000000,
        description:
          "A modern 25-story office tower featuring sustainable design and smart building technology. The project includes commercial spaces, parking facilities, and green areas.",
        photos: [
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500",
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500",
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=500",
        ],
        documents: {
          agreement: { name: "contract_agreement.pdf", size: "2.4 MB" },
          payment: { name: "payment_schedule.pdf", size: "1.8 MB" },
          performance: { name: "performance_bond.pdf", size: "3.1 MB" },
          acceptance: { name: "acceptance_certificate.pdf", size: "1.5 MB" },
        },
        client: {
          name: "Global Properties Inc.",
          contact: "John Smith",
          phone: "+1 (555) 123-4567",
          email: "john.smith@globalproperties.com",
        },
        team: [
          { name: "Sarah Johnson", role: "Project Manager" },
          { name: "Mike Chen", role: "Site Engineer" },
          { name: "Emily Davis", role: "Architect" },
          { name: "David Wilson", role: "Safety Officer" },
        ],
        milestones: [
          {
            date: "2024-03-15",
            title: "Site Preparation Completed",
            status: "completed",
          },
          {
            date: "2024-05-20",
            title: "Foundation Work Finished",
            status: "completed",
          },
          {
            date: "2024-08-30",
            title: "Structural Framework",
            status: "in-progress",
          },
          {
            date: "2024-10-15",
            title: "Exterior Finishing",
            status: "upcoming",
          },
          { date: "2024-12-15", title: "Final Inspection", status: "upcoming" },
        ],
        createdAt: "2024-02-15",
        updatedAt: "2024-06-20",
      };
      setProject(mockProject);
      setLoading(false);
    }, 1000);
  }, [id]);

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

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-4 h-4" />;
      case "In Progress":
        return <Clock className="w-4 h-4" />;
      case "Upcoming":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getMilestoneStatus = (status) => {
    switch (status) {
      case "completed":
        return "text-green-400 bg-green-500/10 border-green-500/20";
      case "in-progress":
        return "text-orange-400 bg-orange-500/10 border-orange-500/20";
      case "upcoming":
        return "text-gray-400 bg-gray-500/10 border-gray-500/20";
      default:
        return "text-gray-400 bg-gray-500/10 border-gray-500/20";
    }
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-64 bg-gray-700 rounded-xl"></div>
                <div className="h-32 bg-gray-700 rounded-xl"></div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-gray-700 rounded-xl"></div>
                <div className="h-32 bg-gray-700 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-10 px-6 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">
            Project Not Found
          </h2>
          <p className="text-gray-400 mb-4">
            The project you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/project")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex w-full px-3 space-x-4"> 
              <div className="">

              <button
                onClick={() => navigate("/project")}
                className="flex items-center px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded  transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Projects
              </button>
              </div>
              <div className="flex items-center space-x-4">
                <div className="">

                <button
                  onClick={() => navigate(`/project/edit/${id}`)}
                  className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition-colors"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </button>
                </div>
                <button className="flex items-center px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition-colors">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/70 backdrop-blur-md rounded-xl p-6 border-gray-700/50">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <HardHat className="w-8 h-8 text-orange-400" />
                  <h1 className="text-3xl font-bold text-white">
                    {project.title}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div
                    className={`flex items-center space-x-2 px-3 py-1 rounded-full border-1${getStatusColor(
                      project.status
                    )}`}
                  >
                    {getStatusIcon(project.status)}
                    <span className="text-sm font-medium">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 text-gray-300">
                    <Building className="w-4 h-4" />
                    <span className="text-sm capitalize">
                      {project.category === "main"
                        ? "Main Contractor"
                        : "Subcontractor"}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 text-gray-300">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{project.location}</span>
                  </div>
                </div>

                <p className="text-gray-300 mb-6">{project.description}</p>
              </div>

              <div className="lg:text-right">
                <div className="text-2xl font-bold text-orange-400 mb-2">
                  {formatCurrency(project.cost)}
                </div>
                <div className="text-sm text-gray-400">Project Budget</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-700">
            <nav className="px-4 flex space-x-10">
              {["overview", "documents", "gallery", "team", "timeline"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 mx-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                      activeTab === tab
                        ? "border-orange-500 text-orange-400"
                        : "border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === "overview" && (
              <>
                {/* Project Details Card */}
                <div className="bg-gray-900/70 backdrop-blur-md rounded-xl p-6  border-gray-700/50">
                  <h2 className="text-xl font-semibold text-white mb-6">
                    Project Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">
                            Start Date
                          </div>
                          <div className="font-medium text-white">
                            {formatDate(project.startDate)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">End Date</div>
                          <div className="font-medium text-white">
                            {formatDate(project.endDate)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Coins className="w-5 h-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">
                            Total Cost
                          </div>
                          <div className="font-medium text-white">
                            {formatCurrency(project.cost)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Folder className="w-5 h-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-400">Category</div>
                          <div className="font-medium text-white capitalize">
                            {project.category === "main"
                              ? "Main Contractor"
                              : "Subcontractor"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Client Information */}
                <div className="bg-gray-900/70 backdrop-blur-md rounded-xl p-6 border-gray-700/50">
                  <h2 className="text-xl font-semibold text-white mb-6">
                    Client Information
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Building className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium text-white">
                          {project.client.name}
                        </div>
                        <div className="text-sm text-gray-400">Company</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium text-white">
                          {project.client.contact}
                        </div>
                        <div className="text-sm text-gray-400">
                          Contact Person
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <div className="font-medium text-white">
                        {project.client.phone}
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <div className="font-medium text-white">
                        {project.client.email}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "documents" && (
              <div className="bg-gray-800/70 backdrop-blur-md rounded-xl p-6  border-gray-700/50">
                <h2 className="text-xl font-semibold text-white mb-6">
                  Project Documents
                </h2>
                <div className="space-y-4">
                  {Object.entries(project.documents).map(([type, doc]) => (
                    <div
                      key={type}
                      className="flex items-center justify-between p-4 border-gray-600 rounded-lg hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-gray-400" />
                        <div>
                          <div className="font-medium text-white capitalize">
                            {type.replace(/([A-Z])/g, " $1").trim()} Letter
                          </div>
                          <div className="text-sm text-gray-400">
                            {doc.name} • {doc.size}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-blue-400 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-green-400 transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "gallery" && (
              <div className="bg-gray-600/70 backdrop-blur-md rounded-xl p-6 border-gray-700/50">
                <h2 className="text-xl font-semibold text-white mb-6">
                  Project Gallery
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.photos.map((photo, index) => (
                    <div
                      key={index}
                      className="relative group cursor-pointer"
                      onClick={() => setSelectedImage(photo)}
                    >
                      <img
                        src={photo}
                        alt={`Project photo ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all rounded-lg flex items-center justify-center">
                        <Eye className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "team" && (
              <div className="bg-gray-600/70 backdrop-blur-md rounded-xl p-6 border-1border-gray-700/50">
                <h2 className="text-xl font-semibold text-white mb-6">
                  Project Team
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.team.map((member, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 border-1border-gray-600 rounded-lg hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-orange-400" />
                      </div>
                      <div>
                        <div className="font-medium text-white">
                          {member.name}
                        </div>
                        <div className="text-sm text-gray-400">
                          {member.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "timeline" && (
              <div className="bg-gray-600/70 backdrop-blur-md rounded-xl p-6 border-1border-gray-700/50">
                <h2 className="text-xl font-semibold text-white mb-6">
                  Project Timeline
                </h2>
                <div className="space-y-4">
                  {project.milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div
                        className={`flex-shrink-0 w-3 h-3 rounded-full mt-2 ${
                          milestone.status === "completed"
                            ? "bg-green-500"
                            : milestone.status === "in-progress"
                            ? "bg-orange-500"
                            : "bg-gray-500"
                        }`}
                      ></div>
                      <div className="flex-1 pb-4 border-b border-gray-600 last:border-b-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="font-medium text-white">
                            {milestone.title}
                          </div>
                          <div
                            className={`px-2 py-1 rounded-full text-xs border-1${getMilestoneStatus(
                              milestone.status
                            )}`}
                          >
                            {milestone.status.replace("-", " ")}
                          </div>
                        </div>
                        <div className="text-sm text-gray-400">
                          {formatDate(milestone.date)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-gray-600/70 backdrop-blur-md rounded-xl p-6 border-1border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-medium text-white">10 months</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-medium text-white">45%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Documents</span>
                  <span className="font-medium text-white">
                    {Object.keys(project.documents).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Team Members</span>
                  <span className="font-medium text-white">
                    {project.team.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-gray-600/70 backdrop-blur-md rounded-xl p-6 border-1border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">
                Recent Activity
              </h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium text-white">
                    Site inspection completed
                  </div>
                  <div className="text-gray-400">2 days ago</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-white">
                    Payment certificate issued
                  </div>
                  <div className="text-gray-400">1 week ago</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-white">
                    Structural design approved
                  </div>
                  <div className="text-gray-400">2 weeks ago</div>
                </div>
              </div>
            </div>

            {/* Important Dates */}
            <div className="bg-gray-600/70 backdrop-blur-md rounded-xl p-6 border-1border-gray-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">
                Important Dates
              </h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium text-white">Next Milestone</div>
                  <div className="text-gray-400">
                    {formatDate(project.milestones[2].date)}
                  </div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-white">Project Created</div>
                  <div className="text-gray-400">
                    {formatDate(project.createdAt)}
                  </div>
                </div>
                <div className="text-sm">
                  <div className="font-medium text-white">Last Updated</div>
                  <div className="text-gray-400">
                    {formatDate(project.updatedAt)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl max-h-full">
            <div className="relative">
              <img
                src={selectedImage}
                alt="Project preview"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
