
import ProjectInformation from "../../../Interfaces/projects";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

import "./charts.css";

interface TilesProps {
    text: string;
}

const COLORS = ["#F59E0B", "#EF4444", "#3B82F6", "#10B981"];

const Charts = ({ text }: TilesProps) => {

    // Get manager projects
    const userproject = ProjectInformation
        .filter((ele) =>
            ele.ManagerEmail.toLowerCase() === text.toLowerCase()
        )
        .flatMap((ele) => ele.Projects);

    // Priority chart data
    const PriorityChart = [
        {
            label: "High",
            Count: userproject.filter(
                (ele) => ele.priority === "High"
            ).length
        },
        {
            label: "Critical",
            Count: userproject.filter(
                (ele) => ele.priority === "Critical"
            ).length
        },
        {
            label: "Medium",
            Count: userproject.filter(
                (ele) => ele.priority === "Medium"
            ).length
        },
        {
            label: "Low",
            Count: userproject.filter(
                (ele) => ele.priority === "Low"
            ).length
        }
    ];

    // Project progress data
    const ProgressChart = userproject.map((ele) => ({
        label: ele.name,
        Count: ele.progress
    }));

    // Project team members data
    const AssigneeChart = userproject.map((ele) => ({
        label: ele.name,
        Count: ele.TeamMembers.length
    }));

    return (
        <div className="charts-container">

            {/* 1. Project Priority Distribution */}
            <div className="chart-card">
                <div className="chart-heading">
                    <div>
                        <h3>Project Priority Distribution</h3>
                        <p>Projects grouped by priority</p>
                    </div>
                </div>

                <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                        <Pie
                            data={PriorityChart}
                            dataKey="Count"
                            nameKey="label"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={4}
                        >
                            {PriorityChart.map((entry, index) => (
                                <Cell
                                    key={entry.label}
                                    fill={COLORS[index]}
                                />
                            ))}
                        </Pie>

                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* 2. Project Progress */}
            <div className="chart-card">
                <div className="chart-heading">
                    <div>
                        <h3>Project Progress</h3>
                        <p>Completion percentage by project</p>
                    </div>
                </div>

                <ResponsiveContainer width="100%" height={280}>
                    <BarChart
                        data={ProgressChart}
                        margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="label"
                            tick={{ fontSize: 10 }}
                            interval={0}
                        />

                        <YAxis domain={[0, 100]} />

                        <Tooltip
                            formatter={(value) => [`${value}%`, "Progress"]}
                        />

                        <Bar
                            dataKey="Count"
                            name="Progress"
                            fill="#6366F1"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* 3. Project Team Allocation */}
            <div className="chart-card">
                <div className="chart-heading">
                    <div>
                        <h3>Project Team Allocation</h3>
                        <p>Team members assigned to each project</p>
                    </div>
                </div>

                <ResponsiveContainer width="100%" height={280}>
                    <BarChart
                        data={AssigneeChart}
                        margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="label"
                            tick={{ fontSize: 10 }}
                            interval={0}
                        />

                        <YAxis allowDecimals={false} />

                        <Tooltip />

                        <Bar
                            dataKey="Count"
                            name="Team Members"
                            fill="#10B981"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* 4. Project Overview Table */}
            <div className="project-table-section">

                <div className="project-table-header">
                    <div>
                        <h2>Project Overview</h2>
                        <p>Track your project status and progress</p>
                    </div>

                    <span className="project-total">
                        {userproject.length} Projects
                    </span>
                </div>

                <div className="project-table-wrapper">
                    <table className="modern-project-table">

                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Progress</th>
                                <th>Due Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {userproject.length > 0 ? (
                                userproject.map((ele) => (
                                    <tr key={ele.id}>
                                        <td>
                                            <div className="project-name-cell">
                                                <span className="project-table-icon">
                                                    {ele.name.charAt(0).toUpperCase()}
                                                </span>
                                                <strong>{ele.name}</strong>
                                            </div>
                                        </td>

                                        <td>
                                            <span
                                                className={`priority-badge ${ele.priority.toLowerCase()}`}
                                            >
                                                {ele.priority}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={`status-badge ${ele.status.toLowerCase().replace(/ /g, "-")}`}
                                            >
                                                {ele.status}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="project-progress">
                                                <span>{ele.progress}%</span>

                                                <div className="progress-track">
                                                    <div
                                                        className="progress-fill"
                                                        style={{
                                                            width: `${ele.progress}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        <td>{ele.dueDate}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="empty-projects">
                                        No projects available
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="project-table-footer">
                    Showing {userproject.length} projects
                </div>

            </div>

        </div>
    );
};

export default Charts;
