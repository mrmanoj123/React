import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="app-footer">
            <div className="footer-left">
                <span className="footer-logo">ProjectHub</span>
                <span>© 2026 ProjectHub. All rights reserved.</span>
            </div>

            <div className="footer-right">
                <a href="#">Help Center</a>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
                <span className="footer-version">Version 1.0.0</span>
            </div>
        </footer>
    );
}

export default Footer;