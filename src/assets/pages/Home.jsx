import { useState, useEffect } from "react";
import {
  Calendar,
  DollarSign,
  Users,
  FileText,
  Clock,
  CheckCircle,
  Hammer,
  Wrench,
  HardHat,
  Truck,
  FolderCheck,
  HandCoins,
} from "lucide-react";

const Home = () => {
  const [recentProjects, setRecentProjects] = useState([
    {
      id: 1,
      name: "Kitchen Renovation",
      status: "In Progress",
      progress: 65,
      client: "Sarah Johnson",
      type: "Residential",
    },
    {
      id: 2,
      name: "Office Wiring",
      status: "Completed",
      progress: 100,
      client: "Tech Solutions Inc.",
      type: "Commercial",
    },
    {
      id: 3,
      name: "Bathroom Remodel",
      status: "Upcoming",
      progress: 0,
      client: "Mike Thompson",
      type: "Residential",
    },
  ]);

  const [quickStats, setQuickStats] = useState({
    activeProjects: 3,
    completedThisMonth: 2,
    pendingQuotes: 4,
    totalRevenue: 12500,
  });

  const [upcomingTasks, setUpcomingTasks] = useState([
    {
      id: 1,
      task: "Site inspection - Johnson Project",
      date: "Today, 2:00 PM",
      priority: "high",
      icon: "👷",
    },
    {
      id: 2,
      task: "Submit electrical permit",
      date: "Tomorrow, 9:00 AM",
      priority: "medium",
      icon: "📋",
    },
    {
      id: 3,
      task: "Client meeting - Thompson Bathroom",
      date: "Dec 15, 10:00 AM",
      priority: "low",
      icon: "🤝",
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      {/* Construction Pattern Overlay */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0 bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 50 L70 30 L90 50 L70 70 Z' fill='none' stroke='%23f97316' stroke-width='2'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Welcome Header with Construction Vibe */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-orange-500/10 p-3 rounded-full">
              <HardHat className="w-8 h-8 text-orange-400" />
            </div>
            <h1 className="text-4xl font-bold text-white">Project Dashboard</h1>
          </div>
          <p className="text-orange-200/80 text-lg">
            Building success, view my projects status
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800/20 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-200/80">
                  Active Sites
                </p>
                <p className="text-2xl font-bold text-white">
                  {quickStats.activeProjects}
                </p>
                <p className="text-xs text-gray-400/70 mt-1">On-site work</p>
              </div>
              <div className="p-3 bg-orange-500/10 rounded-lg">
                <Hammer className="w-6 h-6 text-orange-400/80" />
              </div>
            </div>
          </div>

          <div className="bg-gray-800/20 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-200/80">
                  Completed
                </p>
                <p className="text-2xl font-bold text-white">
                  {quickStats.completedThisMonth}
                </p>
                <p className="text-xs text-gray-400/70 mt-1">
                  Projects delivered
                </p>
              </div>
              <div className="p-3 bg-green-500/10 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-400/80" />
              </div>
            </div>
          </div>

          <div className="bg-gray-800/20 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-200/80">Level</p>
                <p className="text-2xl font-bold text-white">
                  {quickStats.pendingQuotes}
                </p>
                <p className="text-xs text-gray-400/70 mt-1">
                  Licensed and Legitimate
                </p>
              </div>
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <FolderCheck className="w-6 h-6 text-yellow-400/80" />
              </div>
            </div>
          </div>

          <div className="bg-gray-800/20 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/30 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-200/80">
                  Total Cost
                </p>
                <p className="text-2xl font-bold text-white">
                  ${quickStats.totalRevenue.toLocaleString()}
                </p>
                <p className="text-xs text-gray-400/70 mt-1">This month</p>
              </div>
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <HandCoins className="w-6 h-6 text-blue-500/80" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex mb-3 justify-center ">
          <Wrench className="w-5 h-5 m-2.5 text-orange-400/80" />
          <h2 className="text-lg font-semibold text-white">Job Sites</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Projects Column */}
          <div className="bg-gray-800/20 backdrop-blur-sm rounded-xl border-1 border-orange-700/50">
            <div className="px-6 py-4 border-2 border-gray-700/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                <h3 className="font-semibold text-white">Active Projects</h3>
                <span className="bg-orange-500/20 text-orange-300 text-xs px-2 py-1 rounded-full">
                  {
                    recentProjects.filter((p) => p.status === "In Progress")
                      .length
                  }{" "}
                  active
                </span>
              </div>
            </div>
            <div className="p-6 pt-4">
              <div className="space-y-3">
                {recentProjects
                  .filter((project) => project.status === "In Progress")
                  .map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between p-4 bg-gray-700/10 rounded-lg hover:bg-gray-700/20 transition-all duration-300 group border-1border-gray-600/20 hover:border-orange-500/30"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">
                            {project.type === "Commercial" ? "🏢" : "🏠"}
                          </span>
                          <h3 className="font-medium text-white group-hover:text-orange-300/90 transition-colors">
                            {project.name}
                          </h3>
                        </div>
                        <p className="text-sm text-orange-200/80">
                          {project.client}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span
                            className={`inline-block px-2 py-1 rounded text-xs ${
                              project.type === "Commercial"
                                ? "bg-blue-500/10 text-blue-300/90 border-1border-blue-500/20"
                                : "bg-green-500/10 text-green-300/90 border-1border-green-500/20"
                            }`}
                          >
                            {project.type}
                          </span>
                          <span className="text-xs text-gray-400">
                            {project.location}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-500/10 text-orange-400/90 border-1border-orange-500/20">
                          {project.status}
                        </span>
                        <div className="mt-2 w-24 bg-gray-600/50 rounded-full h-2">
                          <div
                            className="bg-orange-500/80 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          {project.progress}% complete
                        </p>
                      </div>
                    </div>
                  ))}

                {recentProjects.filter((p) => p.status === "In Progress")
                  .length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <div className="w-12 h-12 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Wrench className="w-6 h-6 text-gray-600" />
                    </div>
                    <p>No active projects</p>
                    <p className="text-sm mt-1">
                      All projects are completed or upcoming
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Completed & Upcoming Column */}
          <div className="bg-gray-800/20 backdrop-blur-sm rounded-xl border-1border-gray-700/50">
            <div className="px-6 py-4 border-b border-gray-700/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <h3 className="font-semibold text-white">
                  Completed & Upcoming
                </h3>
                <span className="bg-green-500/20 text-green-300 text-xs px-2 py-1 rounded-full">
                  {
                    recentProjects.filter((p) => p.status !== "In Progress")
                      .length
                  }{" "}
                  total
                </span>
              </div>
            </div>
            <div className="p-6 pt-4">
              <div className="space-y-3">
                {recentProjects
                  .filter((project) => project.status !== "In Progress")
                  .map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between p-4 bg-gray-700/10 rounded-lg hover:bg-gray-700/20 transition-all duration-300 group border-1border-gray-600/20"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">
                            {project.type === "Commercial" ? "🏢" : "🏠"}
                          </span>
                          <h3 className="font-medium text-white group-hover:text-orange-300/90 transition-colors">
                            {project.name}
                          </h3>
                        </div>
                        <p className="text-sm text-orange-200/80">
                          {project.client}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span
                            className={`inline-block px-2 py-1 rounded text-xs ${
                              project.type === "Commercial"
                                ? "bg-blue-500/10 text-blue-300/90 border-1border-blue-500/20"
                                : "bg-green-500/10 text-green-300/90 border-1border-green-500/20"
                            }`}
                          >
                            {project.type}
                          </span>
                          <span className="text-xs text-gray-400">
                            {project.duration}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            project.status === "Completed"
                              ? "bg-green-500/10 text-green-400/90 border-1border-green-500/20"
                              : "bg-gray-500/10 text-gray-400/90 border-1border-gray-500/20"
                          }`}
                        >
                          {project.status}
                        </span>
                        {project.status === "Completed" ? (
                          <div className="mt-2 flex items-center justify-end gap-1">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <p className="text-xs mt-3 text-green-400">
                              Completed
                            </p>
                          </div>
                        ) : (
                          <div className="mt-2 w-24 bg-gray-600/50 rounded-full h-2">
                            <div
                              className="bg-gray-400/50 h-2 rounded-full"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        )}
                        {project.completionDate && (
                          <p className="text-xs text-gray-400 mt-1">
                            {project.status === "Completed"
                              ? "Completed on"
                              : "Starts"}{" "}
                            {project.completionDate}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                {recentProjects.filter((p) => p.status !== "In Progress")
                  .length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <div className="w-12 h-12 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-6 h-6 text-gray-600" />
                    </div>
                    <p>No completed or upcoming projects</p>
                    <p className="text-sm mt-1">
                      All projects are currently in progress
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
