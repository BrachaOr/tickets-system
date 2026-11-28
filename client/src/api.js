const BASE_URL = "http://localhost:5000/api/tickets";

export const STATUSES = {
  Open: "פתוח",
  InProgress: "בטיפול",
  Closed: "סגור",
};

export const URGENCIES = {
  Low: "נמוכה",
  Medium: "בינונית",
  High: "גבוהה",
};

async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("לא ניתן להתחבר לשרת. ודאי שהשרת פועל ונסי שוב.");
  }

  if (!response.ok) {
    let message = `אירעה שגיאה בשרת (קוד ${response.status}).`;

    if (response.status === 404) {
      message = "הקריאה לא נמצאה. ייתכן שכבר נמחקה.";
    } else {
      try {
        const body = await response.json();
        if (body.errors) message = Object.values(body.errors).flat().join(" ");
      } catch {
      }
    }
    throw new Error(message);
  }

  return response.status === 204 ? null : response.json();
}

export const api = {
  getTickets({ status, urgency } = {}) {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (urgency) params.set("urgency", urgency);
    const query = params.toString();
    return request(query ? `${BASE_URL}?${query}` : BASE_URL);
  },

  createTicket(ticket) {
    return request(BASE_URL, { method: "POST", body: JSON.stringify(ticket) });
  },

  updateStatus(id, status) {
    return request(`${BASE_URL}/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  },

  deleteTicket(id) {
    return request(`${BASE_URL}/${id}`, { method: "DELETE" });
  },
};
