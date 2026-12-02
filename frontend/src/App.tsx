
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import type { Page } from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState<Page>("Dashboard");
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    fetch("http://localhost:8000/api/hello")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Connection failed");
        }
        return response.json();
      })
      .then(() => setMessage("Backend connected"))
      .catch(() => setMessage("Backend disconnected"));
  }, []);

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <div className="connection-status">{message}</div>

        {activePage === "Dashboard" ? (
          <Dashboard />
        ) : (
          <div className="page-header">
            <h1>{activePage}</h1>
            <p>This page is currently under development.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
