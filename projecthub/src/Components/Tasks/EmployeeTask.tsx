
import ProjectTasks from "../../Interfaces/ProkectTasks";
import ProjectInformation from "../../Interfaces/projects";
import "./EmployeeTask.css";

const EmployeeTasks = () => {

    const Teampeople = new Set(
        ProjectInformation
            .find((ele) => ele.ManagerEmail === "kiran@projecthub.com")
            ?.Projects.flatMap((ele) => ele.TeamMembers)
    );

    const checkpeople = (text: string) =>
        Teampeople.has(text);

    const mapping = ProjectTasks.filter((ele) =>
        checkpeople(ele.assignedTo)
    );


    return (
        <div className="employee-tasks-container">

            <div className="employee-tasks-header">
                <div>
                    <h2>Upcoming Works</h2>
                    <p>Track and manage tasks assigned to your team</p>
                </div>

                <span className="task-count">
                    {mapping.length} Tasks
                </span>
            </div>

            <div className="searchinput">
                <div>
                    <input type="text" name="search" id="search" className="searchbykeyword"
                        placeholder="Seach with any.." />
                </div>
            </div><br />

            <div className="employee-task-table-section">

                <div className="employee-task-table-header">
                    <h3>Team Tasks</h3>
                    <span>{mapping.length} Records</span>
                </div>

                <div className="employee-task-table-wrapper">
                    <table className="employee-task-table">

                        <thead>
                            <tr>
                                <th>Task Name</th>
                                <th>Assigned To</th>
                                <th>Due Date</th>
                                <th>Priority</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {mapping.length > 0 ? (
                                mapping.map((ele, index) => (
                                    <tr key={index}>

                                        <td className="task-name">
                                            {ele.name}
                                        </td>

                                        <td>
                                            <span className="assignee-name">
                                                {ele.assignedTo}
                                            </span>
                                        </td>

                                        <td>
                                            {ele.dueDate}
                                        </td>

                                        <td>
                                            <span className={`task-badge priority-${ele.priority.toLowerCase()}`}>
                                                {ele.priority}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`task-badge status-${ele.status.toLowerCase().replace(/\s+/g, "-")}`}>
                                                {ele.status}
                                            </span>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="no-tasks">
                                        No tasks assigned to your team.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

        </div>
    );
};

export default EmployeeTasks;
