import { STATUSES, URGENCIES } from "../api";

export default function TicketTable({ tickets, busyId, onStatusChange, onDelete }) {
  if (tickets.length === 0) {
    return <p className="empty">לא נמצאו קריאות.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>כותרת</th>
          <th>תיאור</th>
          <th>דחיפות</th>
          <th>סטטוס</th>
          <th>נפתחה</th>
          <th>פעולות</th>
        </tr>
      </thead>
      <tbody>
        {tickets.map((t) => (
          <tr key={t.id} className={busyId === t.id ? "busy" : ""}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.description}</td>
            <td><span className={`badge urgency-${t.urgency}`}>{URGENCIES[t.urgency]}</span></td>
            <td><span className={`badge status-${t.status}`}>{STATUSES[t.status]}</span></td>
            <td>{new Date(t.createdAt + "Z").toLocaleString("he-IL")}</td>
            <td className="actions">
              <select
                value={t.status}
                disabled={busyId === t.id}
                onChange={(e) => onStatusChange(t.id, e.target.value)}
              >
                {Object.entries(STATUSES).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>

              {t.status !== "Closed" && (
                <button disabled={busyId === t.id} onClick={() => onStatusChange(t.id, "Closed")}>
                  סגור
                </button>
              )}

              <button className="danger" disabled={busyId === t.id} onClick={() => onDelete(t.id)}>
                מחק
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

