
function Dashboard() {
  return (
    <div className="dashboard">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Monitor your workload and personal wellbeing.</p>
      </header>

      <div className="stats-grid">
        <div className="card">
          <p>Wellbeing Score</p>
          <h2>7.5/10</h2>
          <small>Last 30 days</small>
        </div>

        <div className="card">
          <p>Weekly Sessions</p>
          <h2>12</h2>
          <small>Sessions this week</small>
        </div>

        <div className="card">
          <p>Client Hours</p>
          <h2>10.5</h2>
          <small>Hours this week</small>
        </div>

        <div className="card">
          <p>Workload Status</p>
          <h2 className="safe">Safe</h2>
          <small>Current workload</small>
        </div>
      </div>

      <section className="panel">
        <h2>Burnout Risk Analysis</h2>
        <p>Estimated risk based on workload and self-assessments.</p>

        <div className="risk-score">32/100</div>

        <div className="risk-bar">
          <div className="risk-indicator" style={{ left: "32%" }} />
        </div>

        <div className="risk-labels">
          <span>Safe</span>
          <span>Warning</span>
          <span>Danger</span>
        </div>

        <p className="safe">Low workload risk</p>
      </section>

      <section className="panel">
        <h2>Your Action Plan</h2>
        <ul>
          <li>Complete your daily wellbeing assessment.</li>
          <li>Schedule breaks between client sessions.</li>
          <li>Continue monitoring your workload.</li>
        </ul>
      </section>

      <small>Prototype — displaying sample data.</small>
    </div>
  );
}

export default Dashboard;
