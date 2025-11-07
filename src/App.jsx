import Home from "./assets/pages/Home";
import Project from "./assets/pages/project/ProjectList";
import AboutMe from "./assets/pages/AboutMe";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PrivateLayout from "./assets/components/layout/PrivateLayout";
import PublicLayout from "./assets/components/layout/PublicLayout";
import Signup from './assets/pages/Signup'
import Welcome from "./assets/pages/Welcome"
import Setting from "./assets/pages/Setting";
import UserList from "./assets/pages/UserList";
import Login from './assets/pages/Login'
import Contact from "./assets/pages/Contact";
import NewProject from './assets/pages/project/NewProject'
import ProjectDetail from "./assets/pages/project/ProjectDetail";



function App() {
  return (
    <div className="bg-gray-600 text-blue-50">
      <Routes>
        <Route element={<PrivateLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Project />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/user" element={<UserList />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/project/add" element={<NewProject />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Route>
        <Route element={<PublicLayout />}>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about-us" element={<AboutMe />} />
          <Route path="/contact-us" element={<Contact />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
