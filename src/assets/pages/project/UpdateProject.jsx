import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  HardHat,
  ArrowLeft,
  Save,
  MapPin,
  Calendar,
  DollarSign,
  Folder,
} from "lucide-react";

const UpdateProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [uploadedFiles, setUploadedFiles] = useState({
    agreement: null,
    payment: null,
    performance: null,
    acceptance: null,
  });

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "main",
    location: "",
    startDate: "",
    endDate: "",
    status: "Upcoming",
    cost: "",
  });

  // Mock data - in real app, this would come from an API
  useEffect(() => {
    setTimeout(() => {
      const mockProject = {
        id: id,
        title: "City Center Office Tower",
        description:
          "A modern 25-story office tower featuring sustainable design and smart building technology.",
        category: "main",
        location: "123 Business District, Downtown",
        startDate: "2024-03-01",
        endDate: "2024-12-31",
        status: "In Progress",
        cost: 25000000,
      };
      setFormData(mockProject);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (type, files) => {
    if (files && files.length > 0) {
      const file = files[0];
      const allowedTypes = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];
      const fileExtension = "." + file.name.split(".").pop().toLowerCase();

      if (!allowedTypes.includes(fileExtension)) {
        alert("Please select a valid file type (PDF, DOC, JPG, PNG)");
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }

      setUploadedFiles((prev) => ({
        ...prev,
        [type]: file,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated project:", { ...formData, uploadedFiles });
    // Handle form submission here
    navigate("/project");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-10 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-12 bg-gray-700 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-10 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/project")}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <HardHat className="w-8 h-8 text-orange-400" />
            <h1 className="text-3xl font-bold text-white">Edit Project</h1>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter project title"
              className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter project description"
              rows="3"
              className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500"
            >
              <option value="main">Main Contractor</option>
              <option value="subContractor">Subcontractor</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Enter project location"
              className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500"
                required
              />
            </div>
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500"
                required
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-orange-500"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Cost */}
          <div>
            <label className="block text-gray-300 font-medium mb-2">Cost</label>
            <input
              type="number"
              name="cost"
              value={formData.cost}
              onChange={handleInputChange}
              placeholder="Enter project cost"
              className="w-full bg-gray-700/50 border-1border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg transition-all font-medium"
          >
            <Save className="w-5 h-5" />
            Update Project
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProject;
