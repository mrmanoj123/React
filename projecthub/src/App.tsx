import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header/Header";
import Usercontext from "./utils/conteaxtApi/UserConteaxt";
import Login from "./pages/Login";
import Projects from "./pages/Projects/projects";
import Home from "./pages/Home/Home";
import ProjectItem from "./pages/ProjectItems/ProjectItem";
import UserProfile from "./pages/UserProfile/UserProfile";
import Footer from "./Components/Footer/Footer";
import Dashboard from "./pages/Dashboard/Dashboard";
import Myteam from "./pages/MyTeam/myteam";
import ShowTasks from "./pages/Works/Tasks";
import Calendarp from "./pages/Calendar/Calendar";
import EmployeeProjects from "./pages/EmployeeProjects/EmployeeProjects";
const App = () => {
  const [login, setlogin] = useState(false)
  const [userdetails, setuserdetails] = useState<string>("")
  const [isManager, SetManager] = useState(false);
  return (
    <div
      style={{
        minHeight: "930px",

        position: "relative"
      }}
    >
      <Usercontext.Provider value={{ isManager, SetManager, login, userdetails }}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Login" element={<Login setlogin={setlogin} SetManager={SetManager} setuserdetails={setuserdetails} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projectitem/:id/pname/:pname" element={<ProjectItem />} />
          <Route path="/user/:id" element={<UserProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-team" element={<Myteam text="sneha@projecthub.com" />} />
          <Route path="/works" element={<ShowTasks />} />
          <Route path="/calendar" element={<Calendarp />} />
          <Route path="/myprojects" element={<EmployeeProjects />} />
        </Routes>

        <Footer />
      </Usercontext.Provider>
    </div>
  );
};

export default App;