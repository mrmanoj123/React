import ProjectInformation from "../../../Interfaces/projects";
import {
    FolderKanban,
    CircleCheck,
    Clock3,
    RefreshCw,
    PauseCircle
} from "lucide-react";

import "./Tiles.css";

interface TilesProps {
    text: string;
}

const Tiles = ({ text }: TilesProps) => {

    const userproject = ProjectInformation
        .filter((ele) =>
            ele.ManagerEmail.toLowerCase() === text.toLowerCase()
        )
        .flatMap((ele) => ele.Projects);

    const projectStats = [
        {
            title: "Total Projects",
            count: userproject.length,
            icon: <FolderKanban />,
            className: "total"
        },
        {
            title: "Completed",
            count: userproject.filter(
                ele => ele.status === "Completed"
            ).length,
            icon: <CircleCheck />,
            className: "completed"
        },
        {
            title: "Not Started",
            count: userproject.filter(
                ele => ele.status === "Not Started"
            ).length,
            icon: <Clock3 />,
            className: "not-started"
        },
        {
            title: "In Progress",
            count: userproject.filter(
                ele => ele.status === "In Progress"
            ).length,
            icon: <RefreshCw />,
            className: "in-progress"
        },
        {
            title: "On Hold",
            count: userproject.filter(
                ele => ele.status === "On Hold"
            ).length,
            icon: <PauseCircle />,
            className: "on-hold"
        }
    ];

    return (
        <section className="project-stats-section">

            <div className="project-stats-heading">
                <div>
                    <h2>Project Overview</h2>
                    <p>Monitor your project performance and progress</p>
                </div>
            </div>

            <div className="project-stats-grid">

                {projectStats.map((item) => (
                    <div
                        className={`project-stat-card ${item.className}`}
                        key={item.title}
                    >
                        <div className="stat-icon">
                            {item.icon}
                        </div>

                        <div className="stat-content">
                            <h4>{item.title}</h4>
                            <h2>{item.count}</h2>
                        </div>

                    </div>
                ))}

            </div>
        </section>
    );
};

export default Tiles;