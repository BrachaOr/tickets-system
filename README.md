# מערכת קריאות שירות (Tickets)

מערכת לניהול קריאות שירות. צד שרת: ASP.NET Core Web API + Entity Framework Core (SQLite). צד לקוח: React (Vite).

## דרישות מקדימות
- .NET 8 SDK
- Node.js 20.19 ומעלה

## הרצת השרת
```bash
cd server
dotnet run
```
השרת רץ בכתובת http://localhost:5000, והתיעוד ב-http://localhost:5000/swagger.
 נוצר אוטומטית בהרצה הראשונה(`tickets.db`)קובץ המסד

## הרצת הלקוח
בטרמינל נוסף:
```bash
cd client
npm install
npm run dev
```
http://localhost:5173 האפליקציה זמינה בכתובת

## Endpoints
| Method | Route | תיאור |
|--------|-------|--------|
| GET | /api/tickets | רשימה, עם סינון: ?status=&urgency=&search= |
| POST | /api/tickets | פתיחת קריאה חדשה |
| PATCH | /api/tickets/{id}/status | עדכון סטטוס |
| DELETE | /api/tickets/{id} | מחיקה (404 אם לא קיימת) |