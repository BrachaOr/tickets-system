import { useEffect, useMemo, useState } from "react";
import { api, STATUSES, URGENCIES } from "./api";
import TicketForm from "./components/TicketForm";
import TicketTable from "./components/TicketTable";

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false; 
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await api.getTickets({ status: statusFilter, urgency: urgencyFilter });
        if (!cancelled) setTickets(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [statusFilter, urgencyFilter]);

  const visibleTickets = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return tickets;
    return tickets.filter((t) => t.title.toLowerCase().includes(term));
  }, [tickets, search]);


  async function handleCreate(newTicket) {
    const created = await api.createTicket(newTicket);
    const matches =
      (!statusFilter || created.status === statusFilter) &&
      (!urgencyFilter || created.urgency === urgencyFilter);
    if (matches) setTickets((prev) => [created, ...prev]);
  }

  async function handleStatusChange(id, status) {
    setBusyId(id);
    setError("");
    try {
      const updated = await api.updateStatus(id, status);
      setTickets((prev) => {
        if (statusFilter && updated.status !== statusFilter) {
          return prev.filter((t) => t.id !== id);
        }
        return prev.map((t) => (t.id === id ? updated : t));
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("למחוק את הקריאה?")) return;
    setBusyId(id);
    setError("");
    try {
      await api.deleteTicket(id);
      setTickets((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="container">
      <h1>ניהול קריאות שירות</h1>

      <TicketForm onCreate={handleCreate} />

      <div className="card">
        <div className="filters">
          <input
            placeholder="חיפוש לפי כותרת..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">כל הסטטוסים</option>
            {Object.entries(STATUSES).map(([v, label]) => (
              <option key={v} value={v}>{label}</option>
            ))}
          </select>
          <select value={urgencyFilter} onChange={(e) => setUrgencyFilter(e.target.value)}>
            <option value="">כל רמות הדחיפות</option>
            {Object.entries(URGENCIES).map(([v, label]) => (
              <option key={v} value={v}>{label}</option>
            ))}
          </select>
        </div>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="loading">טוען קריאות...</p>
        ) : (
          <TicketTable
            tickets={visibleTickets}
            busyId={busyId}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}
