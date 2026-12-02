

import "./projects.css";
//import { FolderKanban, CalendarDays, Users, ArrowRight, User } from "lucide-react";
import ProjectInformation from "../../Interfaces/projects";
import { useState } from "react";
import { useContext } from "react";
import Usercontext from "../../utils/conteaxtApi/UserConteaxt";
import useCustomHook from "../../hooks/Logincheck";
import { useNavigate } from "react-router-dom";

const Projects = () => {

    const [projects, setprojects] = useState(ProjectInformation)
    const [searchprojects, setsearchTerm] = useState<string>("")
    const [status, setstatus] = useState<string>("")
    const context = useContext(Usercontext)
    useCustomHook(context?.login, '/projects')
    const navigate = useNavigate()
    const getProgressLevel = (progress: number) => {
        if (progress === 0) {
            return { label: "Not Started", color: "#94a3b8" };
        }
        if (progress <= 25) {
            return { label: "Just Started", color: "#ef4444" };
        }
        if (progress <= 50) {
            return {
                label: "Working on the Dev Activities", color: "#f97316"
            };
        }
        if (progress <= 75) {
            return { label: "Moved to UAT ", color: "#eab308" };
        }
        if (progress < 100) {
            return { label: "Almost Complete", color: "#3b82f6" };
        }

        return { label: "Completed", color: "#16a34a" };
    };
    const filterProjectsbyname: React.ChangeEventHandler<HTMLInputElement> = (event) => {
        const searchValue = event.currentTarget.value.toLowerCase();
        setsearchTerm(searchValue);
        const managerLevelFilter = ProjectInformation
            .filter((ele) => ele.ManagerEmail === context?.userdetails);
        const updatedProjects = managerLevelFilter
            .map((ele) => ({
                ...ele,
                Projects: ele.Projects.filter((e) =>
                    e.name.toLowerCase().includes(searchValue)
                )
            }));
        setprojects(updatedProjects);
    };
    const filterProjectsbystatus: React.ChangeEventHandler<HTMLSelectElement> = (event) => {
        const searchValue = event.currentTarget.value.toLowerCase();
        setstatus(searchValue);
        const managerLevelFilter = ProjectInformation
            .filter((ele) => ele.ManagerEmail === context?.userdetails);
        if (searchValue.toLowerCase().includes("All Projects")) {
            const updatedProjects = managerLevelFilter
                .map((ele) => ({
                    ...ele,
                    Projects: ele.Projects.filter((e) =>
                        e.status.toLowerCase() === searchValue.toLowerCase()
                    )
                }));
            setprojects(updatedProjects);
        } else {
            console.log(managerLevelFilter)
            setprojects(managerLevelFilter);
        }
    };

    const move = (id: number, pname?: string) => {
        navigate(`/projectitem/${id}/pname/${encodeURIComponent(pname ?? "")}`);
    };
    return (
        <div className="projects-page">

            <div className="projects-header">
                <div>
                    <span className="projects-eyebrow">PROJECT WORKSPACE</span>
                    <h1>Projects</h1>
                    <p>Manage your projects, track progress and collaborate with your team.</p>
                </div>

                <button className="create-project-btn">
                    + Create Project
                </button>
            </div>

            <div className="projects-toolbar">
                <div className="project-search">
                    <input type="text" placeholder="Search projects..."
                        value={searchprojects}
                        onChange={(e) => filterProjectsbyname(e)} />
                    {searchprojects && (
                        <div className="search-suggestions">
                            {
                                projects.map((e) =>
                                    e.Projects.map((el) =>
                                        <div className="suggestion-item" key={el.id}>
                                            <div className="suggestion-icon">
                                                📁
                                            </div>

                                            <div className="suggestion-content">
                                                <span className="suggestion-name">
                                                    {el.name}
                                                </span>
                                                <span className="suggestion-description">
                                                    {el.status} · {el.priority} Priority
                                                </span>
                                            </div>

                                            <span className="suggestion-arrow">→</span>
                                        </div>
                                    )
                                )
                            }
                        </div>
                    )}
                </div>

                <select className="project-filter"
                    onChange={(e) => filterProjectsbystatus(e)}>
                    <option>All Projects</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Not Started</option>
                    <option>On Hold</option>
                </select>
            </div>

            <div className="projects-grid">
                {
                    projects.filter((ele) => ele.ManagerEmail === context?.userdetails).flatMap((ele) => ele.Projects).map((e) =>
                        <div className="project-card">
                            <div className="project-card-header">
                                <h1>{e.name}</h1>
                                <span className={`project-priority ${e.priority.toLowerCase()}`}>
                                    {e.priority}
                                </span>
                            </div>

                            <div className="project-card-body">
                                <p className="project-description">{e.description}</p>

                                <div className="project-details">
                                    <div className="project-detail-item">
                                        <span className="detail-label">Status</span>
                                        <span className={`project-status ${e.status.toLowerCase().replace(" ", "-")}`}>
                                            {e.status}
                                        </span>
                                    </div>

                                    <div className="project-detail-item">
                                        <span className="detail-label">Priority</span>
                                        <span className="detail-value">{e.priority}</span>
                                    </div>


                                </div>

                            </div>
                            <div className="project-progress">
                                <div className="progress-header">
                                    <span>{getProgressLevel(e.progress).label}</span>
                                    <span className="number">{e.progress}%</span>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${e.progress}%`,
                                            backgroundColor: getProgressLevel(e.progress).color
                                        }}
                                    ></div>
                                </div>
                            </div>
                            <div className="project-card-footer">
                                <span>Project ID: #{e.id}</span>
                                {
                                    e.id && (
                                        <button className="view-project-btn"
                                            onClick={() => move(e.id, context?.userdetails)}>View Project →</button>
                                    )
                                }
                            </div>
                        </div>
                    )
                }
            </div>

        </div >
    );
};

export default Projects;