import { useEffect, useRef, useState } from "react";

const RATINGS = [
  ["energy", "Energy"],
  ["stress", "Stress"],
  ["manageability", "Manageability"],
  ["motivation", "Motivation"],
];

const INITIAL_RATINGS = {
  energy: 0,
  stress: 0,
  manageability: 0,
  motivation: 0,
};

export default function App() {
  const [ratings, setRatings] = useState(INITIAL_RATINGS);
  const [writtenResponse, setWrittenResponse] = useState("");
  const [status, setStatus] = useState("");
  const [plan, setPlan] = useState("");
  const [busy, setBusy] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (plan && !dialog.open) dialog.showModal();
    if (!plan && dialog.open) dialog.close();
  }, [plan]);

  function chooseRating(name, value) {
    setRatings((current) => ({ ...current, [name]: Number(value) }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const payload = {
      energy: Number(ratings.energy),
      stress: Number(ratings.stress),
      manageability: Number(ratings.manageability),
      motivation: Number(ratings.motivation),
      written_response: writtenResponse,
    };

    setBusy(true);
    setStatus("Writing the action plan…");
    setPlan("");

    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const detail = data && typeof data.detail === "string" ? data.detail : null;
        throw new Error(detail || `Request failed (${response.status})`);
      }
      setPlan(data.action_plan);
      setStatus("");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header className="page-head">
        <h1>
          <span aria-hidden="true">🧠</span> Therapist Daily Survey
        </h1>
      </header>
      <form onSubmit={onSubmit}>
        {RATINGS.map(([name, label]) => (
          <label className="slider" key={name}>
            <span>{label}</span>
            <strong>{ratings[name]}</strong>
            <input
              type="range"
              name={name}
              min="0"
              max="10"
              step="1"
              value={ratings[name]}
              onChange={(event) => chooseRating(name, event.target.value)}
            />
            <span className="scale-ends">
              <span>0</span>
              <span>10</span>
            </span>
          </label>
        ))}

        <label className="written">
          Written response
          <textarea
            name="written_response"
            value={writtenResponse}
            onChange={(event) => setWrittenResponse(event.target.value)}
          />
        </label>

        <button type="submit" disabled={busy}>
          {busy ? "Writing…" : "Submit"}
        </button>
      </form>

      {status && <p className="status">{status}</p>}
      <dialog ref={dialogRef} className="popup" onClose={() => setPlan("")}>
        <h2>Action plan</h2>
        <pre>{plan}</pre>
        <div className="popup-actions">
          <button type="button" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </main>
  );
}
