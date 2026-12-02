
import "./Header.css";
import Navbar from "../Navbar/nav";


const Header = () => {
    return (
        <header className="header">
            <div className="header-logo">
                <h2>PlanIQ</h2>
            </div>
            <Navbar />
        </header>
    );
};

export default Header;