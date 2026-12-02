import { useState } from "react";
import type { userEmail } from "../Interfaces/types";
import "./Login.css";
import usercheck from "../CustomCodes/UserChecks";
//import type { updatelogin } from "../Interfaces/types";

import type { Dispatch, SetStateAction } from "react"
import { useNavigate } from "react-router-dom";
interface updateL {

    setlogin: Dispatch<SetStateAction<boolean>>,

    SetManager: Dispatch<SetStateAction<boolean>>

    setuserdetails: Dispatch<SetStateAction<string>>
}
const Login = ({ setlogin, SetManager, setuserdetails }: updateL) => {

    const [error, setError] = useState<string>("")
    const [userkey, setuserkey] = useState<userEmail>({
        email: ""
    });
    const move = useNavigate()
    const handleLogin = (e: string) => {
        setuserkey(prev => ({
            ...prev,
            email: e
        }));
    };
    const userType = (user: string) => {
        const isManager = usercheck(user)
        console.log(isManager)
        if (isManager?.role === "Manager") {
            setuserkey({ email: "" });
            setlogin(true);
            SetManager(true);
            setuserdetails(userkey.email);
            move("/")

        } else if (isManager?.role === "Employee") {
            setuserkey({ email: "" });
            setlogin(true);
            SetManager(false);
            setuserdetails(userkey.email);
            move("/")


        } else {
            setError("Please enter a valid email address");
        }

    }

    return (
        <div className="login-container">
            <div className="login-card">

                <div className="login-brand">
                    <h1>PlanIQ</h1>
                    <p>PROJECT MANAGEMENT PORTAL</p>
                </div>

                <div className="login-content">
                    <h2>Welcome Back!</h2>
                    <p className="login-subtitle">
                        Sign in to continue to your workspace
                    </p>

                    <label htmlFor="useremail">
                        Email Address
                    </label>

                    <input
                        type="email"
                        name="useremail"
                        id="useremail"
                        value={userkey.email}
                        onChange={(e) =>
                            handleLogin(e.currentTarget.value)
                        }
                        placeholder="Enter your email"
                    />
                    {
                        error && <p className="error-message">
                            {error}
                        </p>
                    }

                    <button
                        className="login-button"
                        disabled={!userkey.email.trim()}
                        onClick={() => userType(userkey.email)}
                    >
                        Continue
                    </button>
                </div>

                <p className="login-footer">
                    © 2026 ProjectHub. All rights reserved.
                </p>

            </div>
        </div>
    );
};

export default Login;