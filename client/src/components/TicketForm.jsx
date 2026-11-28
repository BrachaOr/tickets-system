import {useState} from 'react';
import { URGENCIES } from "../api";

export default function TicketForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [urgency, setUrgency] = useState("Medium");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault(); 
    if (!title.trim() || !description.trim()) {
      setFormError("יש למלא כותרת ותיאור הבעיה.");
      return;
    }

    setFormError("");
    setSubmitting(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim(), urgency });
      setTitle("");
      setDescription("");
      setUrgency("Medium");
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>פתיחת קריאה חדשה</h2>

      <label>
        כותרת
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} />
      </label>

      <label>
        תיאור הבעיה
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={2000}
        />
      </label>

      <label>
        דחיפות
        <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
          {Object.entries(URGENCIES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>

      {formError && <p className="error">{formError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? "שולח..." : "פתח קריאה"}
      </button>
    </form>
  );
}

