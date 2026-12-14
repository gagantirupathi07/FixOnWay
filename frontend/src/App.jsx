import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
    const [status, setStatus] = useState("Checking backend...");

    useEffect(() => {
        api.get("/health")
            .then(response => {
                console.log("Backend response:", response.data);
                setStatus(response.data.message);
            })
            .catch(error => {
                console.error("Backend error:", error);
                console.error("Error response:", error.response);
                console.error("Request URL:", error.config?.url);
                console.error("Base URL:", error.config?.baseURL);
                setStatus("Backend connection failed");
            });
    }, []);

    return (
        <div className="app">
            <h1>FixOnWay</h1>
            <p>Your Roadside Assistance Partner</p>
            <p>{status}</p>
        </div>
    );
}

export default App;