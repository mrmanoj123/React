
import React, { useContext } from "react";
import { GetemployeeInformation } from "../../CustomCodes/getemployeedata";
import Usercontext from "../../utils/conteaxtApi/UserConteaxt";
import "./EmployeeProjects.css";

const EmployeeProjects = () => {
    const usectx = useContext(Usercontext);

    const EmployeeProjects = GetemployeeInformation(usectx?.userdetails);

    return (
        <div className="employee-projects-container">

            <div className="employee-projects-header">
                <div>
                    <h2>My Projects</h2>
                    <p>View and track your assigned projects</p>
                </div>

                <span className="project-count">
                    {EmployeeProjects?.length || 0} Projects
                </span>
            </div>

            <div className="employee-projects-grid">

                {EmployeeProjects && EmployeeProjects.length > 0 ? (
                    EmployeeProjects.map((project) => (
                        <div className="employee-project-card" key={project.id}>

                            <div className="project-card-header">
                                <h3>{project.name}</h3>

                                <span className={`project-status ${project.status.toLowerCase().replace(/\s+/g, "-")}`}>
                                    {project.status}
                                </span>
                            </div>

                            <p className="project-description">
                                {project.description}
                            </p>

                            <div className="project-priority">
                                <span>Priority</span>
                                <strong className={`priority-${project.priority.toLowerCase()}`}>
                                    {project.priority}
                                </strong>
                            </div>

                            <div className="project-progress-section">
                                <div className="progress-header">
                                    <span>Project Progress</span>
                                    <strong>{project.progress}%</strong>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${project.progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className="project-card-footer">
                                <div>
                                    <span>Start Date</span>
                                    <strong>{project.startDate}</strong>
                                </div>

                                <div>
                                    <span>Due Date</span>
                                    <strong>{project.dueDate}</strong>
                                </div>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="no-projects">
                        <h3>No Projects Found</h3>
                        <p>You don't have any projects assigned yet.</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default EmployeeProjects;
