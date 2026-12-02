
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();
    const location = useLocation();

    const [logindata, setFormdata] = useState({
        username: "",
        password: ""
    });

    function handleChange(e) {
        setFormdata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const handlesubmit = (event) => {
        event.preventDefault();

        const registerdata = location.state;

        console.log("login data", logindata);
        console.log("register data", registerdata);

        if (!registerdata) {
            console.log("Registration data not available");
            return;
        }

        if (
            logindata.username === registerdata.name &&
            logindata.password === registerdata.password
        ) {
            navigate("/dashboard", {
                state: logindata
            });
        } else {
            console.log("Invalid Credentials");
        }
    };

    return (
        <div>
            <h1>Login Page</h1>
            <br />

            <form onSubmit={handlesubmit}>
                <input
                    type="text"
                    placeholder="Enter username"
                    name="username"
                    value={logindata.username}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter password"
                    name="password"
                    value={logindata.password}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
