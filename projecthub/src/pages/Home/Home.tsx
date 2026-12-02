
import { useNavigate } from "react-router-dom";
import {
    ArrowRight,
    FolderKanban,
    Users,
    Target,
    CheckCircle2
} from "lucide-react";

import { useContext } from "react";
import Usercontext from "../../utils/conteaxtApi/UserConteaxt";


import "./Home.css";

const Home = () => {
    const navigate = useNavigate();
    const context = useContext(Usercontext);

    const hadleclick = () => {
        if (!context?.login) {
            navigate("/login")
        }
    }
    return (
        <main className="home-page">

            {/* Hero Section */}
            <section className="home-hero">

                <div className="hero-content">

                    <span className="hero-label">
                        <span className="hero-dot"></span>
                        YOUR WORKSPACE, REIMAGINED
                    </span>

                    <h1>
                        Bring your projects
                        <br />
                        <span>to life.</span>
                    </h1>

                    <p className="hero-description">
                        A smarter way to manage projects, empower teams,
                        and turn great ideas into meaningful results.
                        Keep everything organized and your entire team
                        moving in the right direction.
                    </p>

                    <div className="hero-actions">
                        <button
                            className="primary-btn"
                            onClick={hadleclick}
                        >
                            Get Started
                            <ArrowRight size={18} />
                        </button>

                        <span className="hero-note">
                            Manage work. Build success.
                        </span>
                    </div>

                    <div className="hero-trust">
                        <CheckCircle2 size={17} />
                        <span>One workspace. Every possibility.</span>
                    </div>

                </div>

                {/* Hero Visual */}
                <div className="hero-visual">

                    <div className="visual-glow"></div>

                    <div className="visual-card">
                        <div className="visual-card-header">
                            <div>
                                <span className="visual-eyebrow">
                                    PROJECTHUB WORKSPACE
                                </span>
                                <h3>Better work starts here.</h3>
                            </div>
                            <FolderKanban size={25} />
                        </div>

                        <div className="visual-divider"></div>

                        <div className="visual-feature">
                            <div className="feature-icon blue-icon">
                                <FolderKanban size={21} />
                            </div>
                            <div>
                                <h4>Project Management</h4>
                                <p>Plan and organize your projects.</p>
                            </div>
                        </div>

                        <div className="visual-feature">
                            <div className="feature-icon purple-icon">
                                <Users size={21} />
                            </div>
                            <div>
                                <h4>Team Collaboration</h4>
                                <p>Bring people and ideas together.</p>
                            </div>
                        </div>

                        <div className="visual-feature">
                            <div className="feature-icon green-icon">
                                <Target size={21} />
                            </div>
                            <div>
                                <h4>Task Management</h4>
                                <p>Stay focused on what matters.</p>
                            </div>
                        </div>

                        <div className="visual-footer">
                            <span className="footer-indicator"></span>
                            Everything in one place
                        </div>
                    </div>

                    <div className="floating-label">
                        <CheckCircle2 size={17} />
                        Work smarter, together
                    </div>

                </div>
            </section>


        </main>
    );
};

export default Home;
