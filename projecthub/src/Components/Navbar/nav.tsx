import { useContext, useState } from "react";
import Usercontext from "../../utils/conteaxtApi/UserConteaxt";
import type { EmployeeOptions } from "../../Interfaces/types";
import "./navbar.css"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Navbar = () => {
    const move = useNavigate()
    const context = useContext(Usercontext);
    const [sele, setsele] = useState('')

    if (!context) {
        throw new Error("Navbar must be inside Usercontext.Provider");
    }

    const { isManager, login, userdetails } = context;
    const [managerOption] = useState<EmployeeOptions[]>([
        { name: "Dashboard", path: "/dashboard" },
        { name: "Projects", path: "/projects" },
        { name: "My Team", path: "/my-team" },
        { name: "Calendar", path: "/calendar" },

        { name: "Works", path: "/works" }
    ]);

    const [employeeOptions] = useState<EmployeeOptions[]>([
        { name: "My projects", path: "/myprojects" },
        { name: "My Tasks", path: "/tasks" },
        { name: "My Calendar", path: "/calendar" },
        { name: "Team", path: "/team" }
    ]);
    return (
        <nav className="navbar">


            <ul className="navbar-menu">
                {login ? (
                    isManager ? (
                        managerOption.map((ele, index) => (
                            <li key={index}>
                                <Link
                                    to={ele.path}
                                    className="navbar-item"
                                    style={{
                                        backgroundColor:
                                            sele === ele.name ? "#2563eb" : "transparent",
                                        color: "#ffffff",
                                        transition: "all 0.3s ease-in-out",
                                        borderRadius: "50px",
                                        textDecoration: 'none'
                                    }}
                                    onClick={() => setsele(ele.name)}
                                >
                                    {ele.name}
                                </Link>
                            </li>
                        ))
                    ) : (
                        employeeOptions.map((ele, index) => (
                            <li key={index}>
                                <Link
                                    to={ele.path}
                                    className="navbar-item"
                                    style={{
                                        backgroundColor:
                                            sele === ele.name ? "#2563eb" : "transparent",
                                        color: "#ffffff",
                                        transition: "all 0.3s ease-in-out",
                                        borderRadius: "50px",
                                        textDecoration: 'none'
                                    }}
                                    onClick={() => setsele(ele.name)}
                                >
                                    {ele.name}
                                </Link>
                            </li>
                        ))
                    )
                ) : (
                    <li>Please Login first to use this application</li>
                )}
            </ul>
            {
                login && <div className="header-profile">
                    <span className="profile-name">{userdetails}</span>
                    <div className="profile-avatar">
                        {userdetails.split('')[0]}
                    </div>
                </div>
            }
            {
                !login && <button
                    className="home-login-btn"
                    onClick={() => move("/Login")}
                >
                    Login
                    <span> →</span>
                </button>
            }
        </nav >
    );
};

export default Navbar;