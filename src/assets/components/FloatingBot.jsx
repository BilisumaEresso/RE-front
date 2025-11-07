import { useState, useRef, useEffect } from "react";
import {
  Bot,
  BotOff,
  Send,
  X,
  Minimize2,
  User,
  Trash2,
  BookOpen,
  Code,
  UserCircle,
  Building,
  Phone,
  Mail,
  Globe,
  HelpCircle,
  Settings,
  FileText,
  Users,
  LayoutDashboard,
} from "lucide-react";

const FloatingChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("chat");
  const messagesEndRef = useRef(null);

  const HF_API_TOKEN = import.meta.env.VITE_HUGGING_FACE_TOKEN;

  // Platform Usage Guide
  const usageGuide = {
    "Getting Started": `
# Getting Started with Our Platform

## Welcome! 🎉
This platform helps you manage construction projects and connect with professionals.

### Step-by-Step Guide:
1. **Create Account**: Sign up with your email and phone number
2. **Complete Profile**: Add your details and professional information
3. **Verify Account**: Confirm your email and phone number
4. **Start Exploring**: Navigate through dashboard and features

### First Actions:
- Update your profile picture and bio
- Set your notification preferences
- Explore different project categories
- Connect with other professionals
    `,

    "Dashboard Guide": `
# Dashboard Overview

## Main Sections:

### 📊 Dashboard
- View your active projects
- See recent activities
- Quick access to main features
- Project statistics and progress

### 👥 Users Management
- Browse all platform users
- Filter by role and category
- View user profiles
- Send connection requests

### 🏗️ Projects Section
- Create new projects
- Track ongoing projects
- Upload project documents
- Monitor project timeline

### ⚙️ Settings
- Account settings
- Notification preferences
- Privacy controls
- Theme customization
    `,

    "User Roles": `
# Understanding User Roles

## Available Roles:

### 👤 Client (Role 1)
- Create and manage projects
- Hire consultants
- Track project progress
- Make payments

### 👷 Consultant (Role 2)
- Offer professional services
- Bid on projects
- Provide expert advice
- Manage client relationships

### 🔧 Super Admin (Role 3)
- Platform management
- User management
- System configuration
- Content moderation
    `,

    "Project Management": `
# Managing Projects

## Creating Projects:
1. Go to Projects section
2. Click "Create New Project"
3. Fill in project details:
   - Project name and description
   - Category (Residential/Commercial/Industrial)
   - Budget and timeline
   - Required documents

## Project Categories:
- **Residential**: Homes, apartments, housing projects
- **Commercial**: Offices, shops, business spaces
- **Industrial**: Factories, warehouses, manufacturing
- **Main**: General construction projects

## Project Status:
- **Requested**: Waiting for approval
- **Accepted**: Approved and active
- **Completed**: Finished projects
- **Cancelled**: Terminated projects
    `,

    "Profile & Settings": `
# Profile & Account Settings

## Profile Management:
- Update personal information
- Change profile picture
- Add professional bio
- Set contact preferences

## Account Security:
- Change password
- Two-factor authentication
- Login activity monitoring
- Session management

## Notifications:
- Email notifications
- Push notifications
- Project updates
- Message alerts
    `,
  };

  // Developer & Owner Information
  const developerInfo = {
    "About the Developer": `
# About the Developer 💻

## Bilisuma Eresso
**Full Stack Developer & Software Engineer**

### 🎯 Expertise:
- **Frontend**: React.js, Next.js, Tailwind CSS, JavaScript
- **Backend**: Node.js, Express.js, MongoDB, REST APIs
- **Mobile**: React Native, Flutter
- **DevOps**: AWS, Docker, CI/CD pipelines

### 🔧 Technical Skills:
- Modern web development
- Responsive UI/UX design
- Database design & optimization
- API development & integration
- System architecture & scaling

### 📱 Contact Developer:
- **Email**: bilisumaere21@gmail.com
- **Phone**: +251 90 909 0921
- **Availability**: Available for freelance projects and collaborations
    `,

    "Platform Owner": `
# Platform Ownership

## Construction Management Platform

### 🏢 Platform Vision:
To create a seamless connection between construction professionals and clients, making project management efficient and accessible.

### 🌟 Key Features:
- Real-time project tracking
- Professional networking
- Document management
- Secure communication
- Progress monitoring

### 💼 Business Inquiries:
- Partnership opportunities
- Feature requests
- Custom development
- Enterprise solutions
    `,

    "Technical Stack": `
# Technical Architecture

## Frontend:
- **Framework**: React.js with Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API
- **HTTP Client**: Axios

## Backend:
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT Tokens
- **File Upload**: Multer
- **Validation**: Joi

## Deployment:
- **Frontend**: Vercel/Netlify
- **Backend**: Railway/Render/AWS
- **Database**: MongoDB Atlas
- **Storage**: AWS S3 or similar
    `,

    "Support & Help": `
# Getting Help & Support

## 🆘 Immediate Assistance:
- Use this chatbot for quick answers
- Check the knowledge base
- Contact platform administrator

## 📞 Contact Options:
- **Developer Email**: bilisumaere21@gmail.com
- **Support Hours**: 9:00 AM - 6:00 PM (Local Time)
- **Response Time**: Within 24 hours

## 🐛 Reporting Issues:
1. Describe the problem clearly
2. Include steps to reproduce
3. Add screenshots if possible
4. Specify your device/browser
    `,
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const clearChat = () => {
    setMessages([]);
    setError("");
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      // Check for platform usage questions
      const usageResponse = searchUsageGuide(input.trim());
      if (usageResponse) {
        const botMessage = {
          role: "assistant",
          content: usageResponse,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setLoading(false);
        return;
      }

      // Check for developer/owner questions
      const devResponse = searchDeveloperInfo(input.trim());
      if (devResponse) {
        const botMessage = {
          role: "assistant",
          content: devResponse,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setLoading(false);
        return;
      }

      // Otherwise use AI for general conversation
      const response = await fetch(
        "https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${HF_API_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: {
              past_user_inputs: messages
                .filter((m) => m.role === "user")
                .slice(-5)
                .map((m) => m.content),
              generated_responses: messages
                .filter((m) => m.role === "assistant")
                .slice(-5)
                .map((m) => m.content),
              text: input.trim(),
            },
            parameters: {
              max_length: 1000,
              temperature: 0.7,
              do_sample: true,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      let botResponse;

      if (data.error) {
        if (data.error.includes("loading")) {
          botResponse =
            "The AI model is currently loading. Please try again in a few seconds.";
        } else {
          throw new Error(data.error);
        }
      } else if (data.generated_text) {
        botResponse = data.generated_text;
      } else {
        botResponse =
          "I'm here to help you learn about this platform and its developer! How can I assist you?";
      }

      const botMessage = {
        role: "assistant",
        content: botResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setError("Failed to get response. Please try again.");

      const errorMessage = {
        role: "assistant",
        content:
          "I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  // Search platform usage guide
  const searchUsageGuide = (query) => {
    const lowerQuery = query.toLowerCase();

    if (
      lowerQuery.includes("how to use") ||
      lowerQuery.includes("getting started") ||
      lowerQuery.includes("how do i")
    ) {
      return usageGuide["Getting Started"];
    }
    if (
      lowerQuery.includes("dashboard") ||
      lowerQuery.includes("navigate") ||
      lowerQuery.includes("interface")
    ) {
      return usageGuide["Dashboard Guide"];
    }
    if (
      lowerQuery.includes("role") ||
      lowerQuery.includes("client") ||
      lowerQuery.includes("consultant") ||
      lowerQuery.includes("admin")
    ) {
      return usageGuide["User Roles"];
    }
    if (
      lowerQuery.includes("project") ||
      lowerQuery.includes("create project") ||
      lowerQuery.includes("manage")
    ) {
      return usageGuide["Project Management"];
    }
    if (
      lowerQuery.includes("profile") ||
      lowerQuery.includes("setting") ||
      lowerQuery.includes("account")
    ) {
      return usageGuide["Profile & Settings"];
    }

    return null;
  };

  // Search developer/owner information
  const searchDeveloperInfo = (query) => {
    const lowerQuery = query.toLowerCase();

    if (
      lowerQuery.includes("developer") ||
      lowerQuery.includes("built this") ||
      lowerQuery.includes("who made") ||
      lowerQuery.includes("bilisuma")
    ) {
      return developerInfo["About the Developer"];
    }
    if (
      lowerQuery.includes("owner") ||
      lowerQuery.includes("who owns") ||
      lowerQuery.includes("platform owner") ||
      lowerQuery.includes("business")
    ) {
      return developerInfo["Platform Owner"];
    }
    if (
      lowerQuery.includes("technical") ||
      lowerQuery.includes("stack") ||
      lowerQuery.includes("technology") ||
      lowerQuery.includes("built with")
    ) {
      return developerInfo["Technical Stack"];
    }
    if (
      lowerQuery.includes("support") ||
      lowerQuery.includes("help") ||
      lowerQuery.includes("contact") ||
      lowerQuery.includes("problem")
    ) {
      return developerInfo["Support & Help"];
    }
    if (
      lowerQuery.includes("email") ||
      lowerQuery.includes("phone") ||
      lowerQuery.includes("contact developer")
    ) {
      return developerInfo["About the Developer"];
    }

    return null;
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (isMinimized) setIsMinimized(false);
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  // Quick actions focused on usage and developer info
  const quickActions = [
    "How to use this platform?",
    "Tell me about the developer",
    "What are the user roles?",
    "How to create a project?",
    "Contact developer information",
    "Technical stack used",
  ];

  const handleQuickAction = (action) => {
    setInput(action);
    setTimeout(() => {
      sendMessage();
    }, 100);
  };

  // Format content for display
  const renderContent = (content) => {
    return content.split("\n").map((line, index) => {
      if (line.startsWith("# ")) {
        return (
          <h1 key={index} className="text-lg font-bold text-white mb-2">
            {line.replace("# ", "")}
          </h1>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="text-md font-semibold text-white mt-4 mb-2"
          >
            {line.replace("## ", "")}
          </h2>
        );
      }
      if (line.startsWith("### ")) {
        return (
          <h3
            key={index}
            className="text-sm font-medium text-gray-300 mt-3 mb-1"
          >
            {line.replace("### ", "")}
          </h3>
        );
      }
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <strong key={index} className="text-yellow-400">
            {line.replace(/\*\*/g, "")}
          </strong>
        );
      }
      if (line.startsWith("- ")) {
        return (
          <li key={index} className="text-sm text-gray-300 ml-4">
            {line.replace("- ", "")}
          </li>
        );
      }
      if (
        line.startsWith("📊") ||
        line.startsWith("👥") ||
        line.startsWith("🏗️") ||
        line.startsWith("⚙️") ||
        line.startsWith("👤") ||
        line.startsWith("👷") ||
        line.startsWith("🔧") ||
        line.startsWith("🎯") ||
        line.startsWith("🔧") ||
        line.startsWith("📱") ||
        line.startsWith("🏢") ||
        line.startsWith("🌟") ||
        line.startsWith("💼") ||
        line.startsWith("🆘") ||
        line.startsWith("📞") ||
        line.startsWith("🐛")
      ) {
        return (
          <div
            key={index}
            className="text-sm text-gray-300 mb-1 flex items-start gap-2"
          >
            <span>{line.substring(0, 2)}</span>
            <span>{line.substring(2)}</span>
          </div>
        );
      }
      if (line.trim() === "") {
        return <br key={index} />;
      }
      return (
        <p key={index} className="text-sm text-gray-300 mb-1">
          {line}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 group"
        >
          <Bot className="w-6  h-6" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full text-xs flex items-center justify-center animate-pulse">
            ?
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-0 right-6 w-80 sm:w-96 bg-gray-800 rounded border-1 border-gray-700 shadow-2xl z-50 transition-all duration-300 ${
            isMinimized ? "h-16" : "h-[600px]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-900/50 rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="relative">
                <HelpCircle className="w-6 h-6 text-blue-400" />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-green-500 rounded-full border-1 border-gray-800"></div>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">
                  Platform Guide
                </h3>
                <p className="text-xs text-gray-400">
                  Usage Help & Developer Info
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={toggleMinimize}
                className="p-1 text-gray-400 hover:text-yellow-400 transition-colors"
                title={isMinimized ? "Maximize" : "Minimize"}
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={toggleChat}
                className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content - Only show when not minimized */}
          {!isMinimized && (
            <>
              {/* Tabs */}
              <div className="flex border-b border-gray-700">
                <button
                  onClick={() => setActiveTab("chat")}
                  className={`flex-1 py-2 text-xs font-medium transition-colors ${
                    activeTab === "chat"
                      ? "text-blue-400 border-b-2 border-blue-400"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  <HelpCircle className="w-3 h-3 inline mr-1" />
                  Ask Me
                </button>
                <button
                  onClick={() => setActiveTab("usage")}
                  className={`flex-1 py-2 text-xs font-medium transition-colors ${
                    activeTab === "usage"
                      ? "text-blue-400 border-b-2 border-blue-400"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  <BookOpen className="w-3 h-3 inline mr-1" />
                  Platform Guide
                </button>
                <button
                  onClick={() => setActiveTab("developer")}
                  className={`flex-1 py-2 text-xs font-medium transition-colors ${
                    activeTab === "developer"
                      ? "text-blue-400 border-b-2 border-blue-400"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  <Code className="w-3 h-3 inline mr-1" />
                  Developer Info
                </button>
              </div>

              {/* Chat Tab */}
              {activeTab === "chat" && (
                <>
                  {/* Messages Area */}
                  <div className="flex-1 h-80 overflow-y-auto scroll-auto p-4 space-y-3">
                    {messages.length === 0 && (
                      <div className="text-center">
                        <HelpCircle className="w-8 h-8 text-blue-400 mx-auto mb-2 opacity-70" />
                        <p className="text-gray-400 text-sm mb-4">
                          Hi! I'm here to help you learn about this platform and
                          its developer. Ask me anything!
                        </p>

                        {/* Quick Actions */}
                        <div className="space-y-2">
                          <p className="text-xs text-gray-500">
                            Quick questions:
                          </p>
                          {quickActions.map((action, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuickAction(action)}
                              className="w-full text-left p-2 text-xs bg-gray-700 hover:bg-gray-600 rounded-lg text-gray-300 transition-colors border-1 border-gray-600"
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex gap-2 ${
                          message.role === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        {message.role === "assistant" && (
                          <HelpCircle className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                        )}

                        <div
                          className={`max-w-[85%] rounded-lg p-3 text-sm ${
                            message.role === "user"
                              ? "bg-blue-600 text-white rounded-br-none"
                              : "bg-gray-700 text-gray-200 rounded-bl-none border-1 border-gray-600"
                          }`}
                        >
                          <div className="whitespace-pre-wrap">
                            {renderContent(message.content)}
                          </div>
                          <div className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>

                        {message.role === "user" && (
                          <User className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                        )}
                      </div>
                    ))}

                    {loading && (
                      <div className="flex gap-2 justify-start">
                        <HelpCircle className="w-4 h-4 text-blue-400 mt-1" />
                        <div className="bg-gray-700 text-gray-200 rounded-lg p-3 rounded-bl-none border-1 border-gray-600">
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                              <div
                                className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0.1s" }}
                              ></div>
                              <div
                                className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-400">
                              Finding answer...
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="text-center">
                        <p className="text-red-400 text-xs bg-red-400/10 border-1 border-red-400/20 rounded p-2 inline-block">
                          {error}
                        </p>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area */}
                  <div className="p-3 border-t border-gray-700 bg-gray-900/30 rounded-b-lg">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={handleKeyPress}
                          placeholder="Ask about platform usage or developer..."
                          className="w-full bg-gray-700 border-1 border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 text-sm"
                          disabled={loading}
                        />
                      </div>
                      <button
                        onClick={sendMessage}
                        disabled={loading || !input.trim()}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-2 rounded transition-colors flex items-center justify-center"
                        title="Send message"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Clear chat button */}
                    {messages.length > 0 && (
                      <div className="flex justify-between items-center mt-2">
                        <button
                          onClick={clearChat}
                          className="text-xs text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Clear chat
                        </button>
                        <span className="text-xs text-gray-500">
                          {messages.length} messages
                        </span>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Platform Usage Guide Tab */}
              {activeTab === "usage" && (
                <div className="h-[460px]  overflow-auto scroll-auto">
                  <div className="space-y-6">
                    <div className="text-center mb-4">
                      <BookOpen className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                      <h3 className="text-white font-semibold">
                        Platform Usage Guide
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Learn how to use all features
                      </p>
                    </div>

                    {Object.entries(usageGuide).map(([title, content]) => (
                      <div
                        key={title}
                        className="bg-gray-700/50 rounded-lg p-4 border-1 border-gray-600"
                      >
                        <h4 className="text-blue-400 font-semibold mb-3 text-sm flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          {title}
                        </h4>
                        <div className="text-xs text-gray-300 space-y-2">
                          {renderContent(content)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Developer Information Tab */}
              {activeTab === "developer" && (
                <div className="h-[480px] overflow-y-auto p-4">
                  <div className="space-y-6">
                    <div className="text-center mb-4">
                      <Code className="w-8 h-8 text-green-400 mx-auto mb-2" />
                      <h3 className="text-white font-semibold">
                        Developer Information
                      </h3>
                      <p className="text-gray-400 text-sm">
                        About the creator and technology
                      </p>
                    </div>

                    {Object.entries(developerInfo).map(([title, content]) => (
                      <div
                        key={title}
                        className="bg-gray-700/50 rounded-lg p-4 border-1 border-gray-600"
                      >
                        <h4 className="text-green-400 font-semibold mb-3 text-sm flex items-center gap-2">
                          <Code className="w-4 h-4" />
                          {title}
                        </h4>
                        <div className="text-xs text-gray-300 space-y-2">
                          {renderContent(content)}
                        </div>
                      </div>
                    ))}

                    {/* Contact Developer Card */}
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-4 text-white">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Contact Developer
                      </h4>
                      <div className="text-xs space-y-1">
                        <div className="flex items-center gap-2">
                          <Mail className="w-3 h-3" />
                          <span>bilisumaere@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-3 h-3" />
                          <span>+251 938730818</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <UserCircle className="w-3 h-3" />
                          <span>Bilisuma Eresso</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
};

export default FloatingChatBot;
