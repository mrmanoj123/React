import { useParams } from "react-router-dom";
import { useState } from "react";

import ProjectInformation from "../../Interfaces/projects";
import { getuserdetails } from "../../CustomCodes/UserChecks";

import "./UserProfile.css";

function UserProfile() {

    const { id } = useParams();

    const [activeTab, setActiveTab] = useState("overview");

    const userprojects = ProjectInformation.map(
        (ele) => ele.Projects
    );

    const filteredProjects_filter = userprojects.flatMap(
        (item) =>
            item.filter((items) =>
                items.TeamMembers.includes(String(id))
            )
    );

    const getuser = getuserdetails(String(id));

    if (!id) {
        return (
            <h1 style={{ color: "red" }}>
                No User Found
            </h1>
        );
    }

    return (
        <div className="user-profile-container">

            {/* Profile Cover */}
            <div className="profile-cover">
                <div className="cover-shape shape-one"></div>
                <div className="cover-shape shape-two"></div>
                <div className="cover-shape shape-three"></div>
                <div className="cover-shape shape-four"></div>
            </div>

            {/* Profile Avatar */}
            <div className="profile-avatar-wrapper">
                <div className="profile-avatar">
                    {getuser.name?.slice(0, 2).toUpperCase()}
                </div>

                <span className="profile-status-dot"></span>
            </div>

            {/* User Details */}
            <div className="profile-user-details">

                <h2 className="profile-user-name">
                    {getuser.name}
                    <span className="verified-badge">✓</span>
                </h2>

                <p className="profile-user-email">
                    {getuser.email}
                </p>

                <div className="profile-user-meta">
                    <span>▣ {getuser.IsManager}</span>
                    <span>⌖ ProjectHub</span>

                </div>

            </div>

            {/* Profile Navigation */}
            <div className="profile-tabs">

                {["overview", "projects", "tasks", "activity", "team"].map(
                    (tab) => (
                        <button
                            key={tab}
                            className={activeTab === tab ? "active" : ""}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    )
                )}

            </div>

            {/* Tab Content */}
            <div className="profile-tab-content">

                {/* OVERVIEW */}
                {activeTab === "overview" && (

                    <div className="profile-overview">

                        <div className="profile-info-card">
                            <h3>Personal Information</h3>

                            <div className="profile-info-item">
                                <label>Full Name</label>
                                <p>{getuser.name}</p>
                            </div>

                            <div className="profile-info-item">
                                <label>email Address</label>
                                <p>{getuser.email}</p>
                            </div>



                            <div className="profile-info-item">
                                <label>Role</label>
                                <p>{getuser.IsManager}</p>
                            </div>

                            <div className="profile-info-item">
                                <label>Account Status</label>
                                <p className="active-status">Active</p>
                            </div>
                        </div>

                        <div className="profile-info-card">
                            <h3>Work Summary</h3>

                            <div className="profile-stat-grid">

                                <div className="profile-stat">
                                    <h2>{filteredProjects_filter.length}</h2>
                                    <p>Total Projects</p>
                                </div>

                                <div className="profile-stat">
                                    <h2>
                                        {filteredProjects_filter.filter(
                                            (p) => p.status === "In Progress"
                                        ).length}
                                    </h2>
                                    <p>Active Projects</p>
                                </div>

                                <div className="profile-stat">
                                    <h2>
                                        {filteredProjects_filter.filter(
                                            (p) => p.status === "Completed"
                                        ).length}
                                    </h2>
                                    <p>Completed Projects</p>
                                </div>

                                <div className="profile-stat">
                                    <h2>
                                        {filteredProjects_filter.filter(
                                            (p) => p.status === "Not Started"
                                        ).length}
                                    </h2>
                                    <p>Not Started</p>
                                </div>

                            </div>
                        </div>

                    </div>
                )}

                {/* PROJECTS */}
                {activeTab === "projects" && (

                    <div className="profile-info-card">
                        <h3>Assigned Projects</h3>

                        <div className="profile-project-list">

                            {filteredProjects_filter.length > 0 ? (

                                filteredProjects_filter.map((project) => (

                                    <div
                                        className="profile-project-card"
                                        key={project.id}
                                    >
                                        <div>
                                            <h4>{project.name}</h4>
                                            <p>{project.description}</p>
                                            <small>
                                                Project ID: {project.id}
                                            </small>
                                        </div>

                                        <div className="project-card-meta">
                                            <span className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                                                {project.status}
                                            </span>

                                            <span className={`project-priority ${project.priority.toLowerCase()}`}>
                                                {project.priority}
                                            </span>

                                            <span>
                                                {project.progress}% Complete
                                            </span>
                                        </div>

                                    </div>
                                ))

                            ) : (
                                <p>No projects assigned to this employee.</p>
                            )}

                        </div>
                    </div>
                )}

                {/* TASKS */}
                {/* TASKS */}
                {activeTab === "tasks" && (
                    <div className="profile-info-card">
                        <div className="tasks-heading">
                            <h3>Assigned Tasks</h3>
                            <span className="task-count">{getuser.Tasks
                                .length} Tasks</span>
                        </div>

                        {getuser.Tasks.length > 0 ? (
                            <div className="tasks-table-container">
                                <table className="tasks-table">
                                    <thead>
                                        <tr>
                                            <th>Task ID</th>
                                            <th>Task Name</th>
                                            <th>Status</th>
                                            <th>Priority</th>
                                            <th>Project ID</th>
                                            <th>Estimated Hours</th>
                                            <th>Actual Hours</th>
                                            <th>Start Date</th>
                                            <th>Due Date</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {getuser.Tasks.map((task) => (
                                            <tr key={task.id}>
                                                <td>TASK-{task.id}</td>
                                                <td className="task-name">{task.name}</td>
                                                <td>
                                                    <span className={`task-status ${task.status.toLowerCase().replace(" ", "-")}`}>
                                                        {task.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`task-priority ${task.priority.toLowerCase()}`}>
                                                        {task.priority}
                                                    </span>
                                                </td>
                                                <td>{task.projectId}</td>
                                                <td>{task.estimatedHours} hrs</td>
                                                <td>{task.actualHours} hrs</td>
                                                <td>{task.startDate}</td>
                                                <td>{task.dueDate}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="no-tasks">No tasks assigned to this user.</p>
                        )}
                    </div>
                )}

                {/* ACTIVITY */}
                {activeTab === "activity" && (
                    <div className="profile-info-card">
                        <h3>Recent Activity</h3>
                        <p>Recent project and task activities will appear here.</p>
                    </div>
                )}

                {/* TEAM */}
                {activeTab === "team" && (
                    <div className="profile-info-card">
                        <h3>Team Information</h3>

                        {/* Manager Details */}
                        <div className="manager-details">
                            <h4>Reporting Manager</h4>

                            <div className="profile-team-member">
                                <div className="team-avatar manager-avatar">
                                    {getuser.managerDetails.name.charAt(0).toUpperCase()}
                                </div>

                                <div className="team-member-info">
                                    <h4>{getuser.managerDetails.name}</h4>
                                    <p>{getuser.managerDetails.email}</p>
                                    <span>Manager</span>
                                </div>
                            </div>
                        </div>

                        {/* Team Members */}
                        <div className="team-members-section">
                            <h4>Team Members</h4>

                            {getuser.Team?.length > 0 ? (
                                <div className="profile-team-list">
                                    {getuser.Team.map((member, index) => (
                                        <div className="profile-team-member" key={index}>
                                            <div className="team-avatar">
                                                {member.charAt(0).toUpperCase()}
                                            </div>

                                            <div className="team-member-info">
                                                <h4>{member}</h4>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>No team members found.</p>
                            )}
                        </div>
                    </div>
                )}

            </div>

        </div>
    );
}

export default UserProfile;