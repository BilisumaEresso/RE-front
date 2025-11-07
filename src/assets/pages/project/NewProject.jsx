import { HardHat, Bot, Plus, MapPin } from "lucide-react";
import { useState } from "react";

const NewProject = () => {
  const [uploadedFiles, setUploadedFiles] = useState({
    agreement: null,
    payment: null,
    performance: null,
    acceptance: null,
  });

  const handleFileChange = (type, files) => {
    if (files && files.length > 0) {
      const file = files[0];

      // Validate file type
      const allowedTypes = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];
      const fileExtension = "." + file.name.split(".").pop().toLowerCase();

      if (!allowedTypes.includes(fileExtension)) {
        alert("Please select a valid file type (PDF, DOC, JPG, PNG)");
        return;
      }

      // Validate file size (10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }

      setUploadedFiles((prev) => ({
        ...prev,
        [type]: file,
      }));

      // You can also upload to server or store locally
      console.log(`${type} letter uploaded:`, file.name);
    }
  };

  // Optional: Remove file function
  const removeFile = (type) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [type]: null,
    }));
  };
  return (
    <div className="text-gray-800 max-w-2xl mx-auto mt-12 bg-white border-1border-gray-200 shadow-lg rounded-xl p-6">
      <div className="flex justify-start mb-4">
        <button
          onClick={() => window.history.back()}
          className="flex bg-red-500 items-center px-4 py-2 rounded text-white hover:text-gray-800 hover:bg-amber-600 transition-colors"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Go Back
        </button>
      </div>
      <h2 className="flex justify-center items-center text-2xl font-semibold  mb-2">
        <HardHat className="text-blue-600 w-6 h-6 mr-2" />
        Project Entry Form
      </h2>

      <p className="text-center text-gray-600 mb-6 flex justify-center items-center gap-1">
        Fill the form with the appropriate details, or ask the{" "}
        <a
          href="/chat"
          className="text-blue-600 hover:underline flex items-center gap-1"
        >
          <Bot className="w-4 h-4" /> Chat Bot
        </a>
      </p>

      <form className="space-y-5 border-t border-gray-200 pt-6">
        {/* Title Field */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Title</label>
          <input
            type="text"
            placeholder="Enter project title"
            className="w-full border-1border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* category */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Category
          </label>
          <select
            className="block border-1px-2 rounded rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500  border-blue-800"
            name="category"
          >
            <option value="main">Main Contractor</option>
            <option value="subContractor"> Subcontractor</option>
          </select>
        </div>
        {/* Location */}

        <div>
          <label className="flex text-gray-700 font-medium mb-1">
            Location
          </label>
          <input
            type="text"
            placeholder="Enter project Location"
            className="w-full border-1border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Date  */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Start Date
          </label>
          <input
            type="date"
            className="w-full border-1border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            End Date
          </label>
          <input
            type="date"
            className="w-full border-1border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* status */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Category
          </label>
          <select
            className="block border-1px-2 rounded rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500  border-blue-800"
            name="category"
          >
            <option value="Upcoming">Upcoming</option>
            <option value="In Progress">In Progress </option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        {/* Cost Field */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Cost</label>
          <input
            type="number"
            placeholder="Enter project cost"
            className="w-full border-1border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* photos of project */}
        <div className="mb-4">
          <label
            htmlFor="project-photos"
            className="flex text-gray-700 font-medium mb-2"
          >
            Photos of Project
          </label>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 transition-colors hover:border-blue-400 focus-within:border-blue-500">
            <input
              id="project-photos"
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.jnp" // Added accept attribute
              className="w-full opacity-0 absolute h-0" // Hide default input
              onChange={(e) => {
                // Handle file selection
                const files = e.target.files;
                console.log("Selected files:", files);
              }}
            />

            {/* Custom upload area */}
            <div className="text-center">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="flex text-sm text-gray-600 justify-center">
                <label
                  htmlFor="project-photos"
                  className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none"
                >
                  <span>Upload photos</span>
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, JPEG, JNP up to 10MB each
              </p>
            </div>
          </div>

          {/* File preview area (optional) */}
          <div id="file-preview" className="mt-3 grid grid-cols-3 gap-2 hidden">
            {/* File previews will be added here dynamically */}
          </div>
        </div>
        {/* supporting documents */}
        <div className="mb-6">
          <label className="flex text-gray-700 font-medium mb-2">
            Supporting Documents
            <span className="text-gray-400 text-sm ml-1 font-normal">
              (optional)
            </span>
          </label>

          <div className="space-y-4">
            {/* Agreement Letter */}
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 transition-colors hover:border-blue-300 focus-within:border-blue-400">
              <input
                id="agreement-letter"
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="w-full opacity-0 absolute h-0"
                onChange={(e) => handleFileChange("agreement", e.target.files)}
              />

              <div className="text-center">
                <svg
                  className="mx-auto h-8 w-8 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex flex-col sm:flex-row items-center justify-center text-sm text-gray-600 gap-1">
                  <label
                    htmlFor="agreement-letter"
                    className="cursor-pointer font-medium text-blue-600 hover:text-blue-500"
                  >
                    Agreement Letter
                  </label>
                  <span className="text-gray-500">(Optional)</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOC, JPG, PNG up to 10MB
                </p>
              </div>
            </div>

            {/* Payment Letter - Current or Final */}
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 transition-colors hover:border-blue-300 focus-within:border-blue-400">
              <input
                id="payment-letter"
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="w-full opacity-0 absolute h-0"
                onChange={(e) => handleFileChange("payment", e.target.files)}
              />

              <div className="text-center">
                <svg
                  className="mx-auto h-8 w-8 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex flex-col sm:flex-row items-center justify-center text-sm text-gray-600 gap-1">
                  <label
                    htmlFor="payment-letter"
                    className="cursor-pointer font-medium text-blue-600 hover:text-blue-500"
                  >
                    Payment Letter
                  </label>
                  <span className="text-gray-500">
                    (Current or Final - Optional)
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOC, JPG, PNG up to 10MB
                </p>
              </div>
            </div>

            {/* Performance Letter */}
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 transition-colors hover:border-blue-300 focus-within:border-blue-400">
              <input
                id="performance-letter"
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="w-full opacity-0 absolute h-0"
                onChange={(e) =>
                  handleFileChange("performance", e.target.files)
                }
              />

              <div className="text-center">
                <svg
                  className="mx-auto h-8 w-8 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex flex-col sm:flex-row items-center justify-center text-sm text-gray-600 gap-1">
                  <label
                    htmlFor="performance-letter"
                    className="cursor-pointer font-medium text-blue-600 hover:text-blue-500"
                  >
                    Performance Letter
                  </label>
                  <span className="text-gray-500">(Optional)</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOC, JPG, PNG up to 10MB
                </p>
              </div>
            </div>

            {/* Acceptance Letter - Provisional or Final */}
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 transition-colors hover:border-blue-300 focus-within:border-blue-400">
              <input
                id="acceptance-letter"
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="w-full opacity-0 absolute h-0"
                onChange={(e) => handleFileChange("acceptance", e.target.files)}
              />

              <div className="text-center">
                <svg
                  className="mx-auto h-8 w-8 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex flex-col sm:flex-row items-center justify-center text-sm text-gray-600 gap-1">
                  <label
                    htmlFor="acceptance-letter"
                    className="cursor-pointer font-medium text-blue-600 hover:text-blue-500"
                  >
                    Acceptance Letter
                  </label>
                  <span className="text-gray-500">
                    (Provisional or Final - Optional)
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOC, JPG, PNG up to 10MB
                </p>
              </div>
            </div>
          </div>

          {/* File preview area for all documents */}
          <div id="documents-preview" className="mt-4 space-y-2 hidden">
            {/* Document previews will be added here dynamically */}
          </div>
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className=" flex px-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          <Plus />
          Add Project
        </button>
      </form>
    </div>
  );
};

export default NewProject;
