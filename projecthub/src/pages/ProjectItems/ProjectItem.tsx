import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProjectItem.css";
import { getsingleproject, getTasks } from "../../CustomCodes/ProjectFilter";

import { GetemployeeInformation } from "../../CustomCodes/getemployeedata";
function ProjectItem() {
    const { id, pname } = useParams();
    const navigate = useNavigate();
    const tasks = getTasks(Number(id));
    const [activeTab, setActiveTab] = useState<"overview" | "Tasks">("overview");
    const [filtervalue, setfiltervalue] = useState<string>("")
    const [Tasks, setTasks] = useState(tasks)


    if (!id || !pname) {
        return <h2>Invalid project details</h2>;
    }

    const colors = [
        "#DBEAFE",
        "#DCFCE7",
        "#FCE7F3",
        "#FEF3C7",
        "#EDE9FE",
        "#FFEDD5"
    ];

    const projectInfo = getsingleproject(Number(id), pname);

    const filtertaks = (text: string) => {
        setfiltervalue(text)
        const Updatedtasks = Tasks.filter((element) => element.name.toLowerCase().includes(text.toLowerCase()))
        setTasks(Updatedtasks)
    }
    const ResetFilters = () => {
        setfiltervalue("")
        const ResetTasks = getTasks(Number(id))
        setTasks(ResetTasks)
    }
    const peoplesearch = (text: string) => {


        const PSearch = tasks
        const filteredsearch = PSearch.filter((ele) => ele.assignedTo.toLowerCase() === text.toLowerCase())
        setTasks(filteredsearch)
    }
    const userdetails = (text: string) => {
        navigate(`/user/${text}`)
    }

    if (!projectInfo || projectInfo.length === 0) {
        return (
            <div className="project-not-found">
                <h2>Project Not Found</h2>
                <button onClick={() => navigate("/projects")}>
                    Back to Projects
                </button>
            </div>
        );
    }

    return (
        <div className="project-details-container">

            <button
                className="back-project-btn"
                onClick={() => navigate("/projects")}
            >
                ← Back to Projects
            </button>

            {projectInfo.map((ele) => (
                <div className="project-details-card" key={ele.id}>

                    {/* Project Header */}
                    <div className="project-header">
                        <h1>{ele.name}</h1>

                        <div className="project-header-info">

                            <button className={`status-badge ${ele.status.toLowerCase().replace(" ", "-")}`}>
                                {ele.status}
                            </button>



                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="project-tabs">
                        <button
                            className={activeTab === "overview" ? "tab-btn active" : "tab-btn"}
                            onClick={() => setActiveTab("overview")}
                        >
                            Overview
                        </button>

                        <button
                            className={activeTab === "Tasks" ? "tab-btn active" : "tab-btn"}
                            onClick={() => setActiveTab("Tasks")}
                        >
                            Tasks
                        </button>
                    </div>

                    {/* Overview Tab */}
                    {activeTab === "overview" && (
                        <div className="overview-layout">

                            {/* LEFT SECTION - General Information */}
                            <section className="general-info-section">
                                <div className="section-heading">
                                    <h2>General Information</h2>
                                    <p>Basic project details</p>
                                </div>

                                <div className="general-info-list">

                                    <div className="info-item">
                                        <span>Project ID</span>
                                        <h3>#{ele.id}</h3>
                                    </div>

                                    <div className="info-item">
                                        <span>Project Name</span>
                                        <h3>{ele.name}</h3>
                                    </div>

                                    <div className="info-item">
                                        <span>Priority</span>
                                        <h3 className={`priority-badge ${ele.priority.toLowerCase()}`}>
                                            {ele.priority}
                                        </h3>
                                    </div>

                                    <div className="info-item">
                                        <span>Status</span>
                                        <h3>{ele.status}</h3>
                                    </div>

                                    <div className="info-item">
                                        <span>Start Date</span>
                                        <h3>{ele.startDate}</h3>
                                    </div>

                                    <div className="info-item">
                                        <span>Due Date</span>
                                        <h3>{ele.dueDate}</h3>
                                    </div>

                                </div>
                            </section>


                            {/* RIGHT SECTION - Project Overview */}
                            <section className="project-overview-section">

                                <div className="section-heading">
                                    <h2>Project Overview</h2>
                                    <p>Description, progress and team details</p>
                                </div>

                                <div className="overview-description">
                                    <h3>Description</h3>
                                    <p>{ele.description}</p>
                                </div>

                                <div className="project-progress">
                                    <div className="progress-header">
                                        <h3>Project Progress</h3>
                                        <span>{ele.progress}%</span>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${ele.progress}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="project-team-section">
                                    <h3>Team Members ({ele.TeamMembers.length})</h3>

                                    <div className="team-member-list">
                                        {ele.TeamMembers.map((member, index) => (
                                            <div key={member} className="team-member-card"
                                                style={{ cursor: 'pointer' }}>
                                                <div
                                                    className="team-member-avatar"
                                                    style={{
                                                        backgroundColor: colors[index % colors.length],
                                                        cursor: 'pointer'
                                                    }}
                                                    onClick={() => userdetails(member)}
                                                >
                                                    {member.slice(0, 2).toUpperCase()}
                                                </div>
                                                <span>{member}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </section>

                        </div>
                    )}

                    {/* Tasks Tab */}
                    {activeTab === "Tasks" && (
                        <div className="Tasks-section">
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                width: "100%",
                                marginBottom: "20px"
                            }}>
                                <h1 style={{
                                    fontSize: "22px",
                                    fontWeight: 700,
                                    color: "#1E293B",
                                    margin: 0
                                }}>
                                    Project Tasks
                                </h1>

                                <div className="team-avatars" style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "2px"
                                }}>
                                    {ele.TeamMembers.map((item, index) => (
                                        <button
                                            key={item}
                                            title={item}
                                            className="team-avatar"
                                            style={{
                                                backgroundColor: colors[index % colors.length]
                                            }}
                                            onClick={() => peoplesearch(item)}
                                        >
                                            {item.slice(0, 2).toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                flexWrap: "wrap",
                                marginBottom: "20px"
                            }}>
                                <input
                                    type="text"
                                    value={filtervalue}
                                    onChange={(e) => filtertaks(e.currentTarget.value)}
                                    name="filtervalue"
                                    id="filtervalue"
                                    placeholder="Search Tasks..."
                                    style={{
                                        width: "100%",
                                        maxWidth: "450px",
                                        padding: "11px 16px",
                                        fontSize: "14px",
                                        fontFamily: "inherit",
                                        color: "#334155",
                                        backgroundColor: "#FFFFFF",
                                        border: "1px solid #CBD5E1",
                                        borderRadius: "8px",
                                        outline: "none",
                                        boxSizing: "border-box",
                                        boxShadow: "0 1px 2px rgba(0,0,0,0.04)"
                                    }}
                                />

                                <button
                                    type="button"
                                    onClick={ResetFilters}
                                    style={{
                                        padding: "11px 18px",
                                        fontSize: "13px",
                                        fontWeight: 600,
                                        color: "#475569",
                                        backgroundColor: "#F8FAFC",
                                        border: "1px solid #CBD5E1",
                                        borderRadius: "8px",
                                        cursor: "pointer",
                                        whiteSpace: "nowrap",
                                        transition: "all 0.2s ease"
                                    }}
                                >
                                    ↻ Reset Filters
                                </button>
                            </div>

                            {Tasks && Tasks.length > 0 ? (
                                <div className="Tasks-list"
                                    style={{
                                        cursor: 'pointer'
                                    }}>
                                    {Tasks.map((task) => (
                                        <div className="task-card" key={task.id}>

                                            {/* Header */}
                                            <div className="task-card-header">
                                                <span className="task-id">TASK-{task.id}</span>

                                                <span className={`task-status ${task.status.toLowerCase().replace(" ", "-")}`}>
                                                    {task.status}
                                                </span>
                                            </div>

                                            {/* Task Information */}
                                            <div className="task-card-content">
                                                <h3>{task.name}</h3>
                                                <p>{task.description}</p>
                                            </div>

                                            {/* Priority and Assignment */}
                                            <div className="task-card-details">
                                                <div>
                                                    <label>Priority</label>
                                                    <span className={`task-priority ${task.priority.toLowerCase()}`}>
                                                        {task.priority}
                                                    </span>
                                                </div>

                                                <div>
                                                    <label>Assigned To</label>
                                                    <span>{task.assignedTo}</span>
                                                </div>
                                            </div>

                                            {/* Dates and Hours */}
                                            <div className="task-card-details">
                                                <div>
                                                    <label>Start Date</label>
                                                    <span>{task.startDate}</span>
                                                </div>

                                                <div>
                                                    <label>Due Date</label>
                                                    <span>{task.dueDate}</span>
                                                </div>
                                            </div>

                                            <div className="task-card-details">
                                                <div>
                                                    <label>Estimated Hours</label>
                                                    <span>{task.estimatedHours} hrs</span>
                                                </div>

                                                <div>
                                                    <label>Actual Hours</label>
                                                    <span>{task.actualHours} hrs</span>
                                                </div>
                                            </div>

                                            {/* Completion */}
                                            <div className="task-card-footer">
                                                <div>
                                                    <label>Completed Date</label>
                                                    <span>{task.completedDate || "Not completed"}</span>
                                                </div>

                                                <div>
                                                    <label>Created At</label>
                                                    <span>{task.createdAt}</span>
                                                </div>
                                            </div>

                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>No Tasks available for this project.</p>
                            )}
                        </div>
                    )}

                </div>
            ))}

        </div>
    );
}

export default ProjectItem;