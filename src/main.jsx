import React from "react";
import ReactDOM from "react-dom/client";
import AppLoader from "./app.jsx";
import "./style.css";

ReactDOM.createRoot(
    document.getElementById("root")
).render(
    <React.StrictMode>
        <AppLoader />
    </React.StrictMode>
);