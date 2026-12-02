interface manager {
    text: string
}

import ProjectInformation from "../../Interfaces/projects";
import "./myteam.css"
import { useNavigate } from "react-router-dom";

const Myteam = ({ text }: manager) => {

    const move = useNavigate()
    const userproject = ProjectInformation
        .filter((ele) =>
            ele.ManagerEmail.toLowerCase() === text.toLowerCase()
        )
        .flatMap((ele) => ele.Projects);

    const myteam = new Set(
        userproject.flatMap((e) => e.TeamMembers)
    );

    const userdetails = (text: string) => {
        move(`/user/${text}`)
    }


    const getInitials = (name: string) => {
        return name
            .trim()
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((word) => word[0].toUpperCase())
            .join("");
    };

    return (
        <div className="myteam-container">

            <div className="myteam-header">
                <div>
                    <h2>My Team</h2>
                    <p>Manage and view your team members</p>
                </div>

                <span className="team-count">
                    {myteam.size} Members
                </span>
            </div>

            <div className="myteam-list">

                {[...myteam].map((ele, index) => (
                    <div className="myteam-member" key={index}>

                        <div className="member-avatar">
                            {getInitials(ele)}
                        </div>

                        <div className="member-info">
                            <h3>{ele}</h3>
                            <p>Team Member</p>
                        </div>

                        <div className="member-arrow">
                            <button className="member-arrow"
                                onClick={() => userdetails(ele)}>
                                View <span>›</span>
                            </button>
                        </div>

                    </div>
                ))}

                {myteam.size === 0 && (
                    <div className="myteam-empty">
                        No team members found.
                    </div>
                )}

            </div>

        </div>
    );
};

export default Myteam;