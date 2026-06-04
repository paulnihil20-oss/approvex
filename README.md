# ApproveX - College Approval & Activity Workspace

ApproveX is a clean, modern, and visually appealing Single Page Application (SPA) designed to streamline and automate day-to-day college activities and permission granting workflows (e.g., student leaves, On-Duty (OD) claims, club event hosting, lab access bookings, and official certificate issuances).

It features a high-fidelity glassmorphic design system that supports seamless transitions between Dark and Light visual themes, interactive SVG charts, and multi-user perspective toggles.

---

## ✨ Features

- **Multi-Role Simulation**: Toggle workspace perspectives instantly between:
  - **Student (Requester)**: Submit requests, track status timeline progress, and ask clarification queries.
  - **Faculty Advisor (Reviewer)**: Review pending student leaves/permissions, approve/reject, or request revisions.
  - **Head of Department (HoD) (Final Approver)**: Authorize events, high-budget requests, and view college-wide analytics.
- **Dynamic Request Wizard**: Modal form that displays custom input fields contextually based on your selection (Leave/OD, Venue Booking, Lab Access, or Document Request).
- **Interactive Schedule Calendar**: A full calendar grid mapping approved leaves, events, and bookings to category-colored dots, complete with month-switching controls and date agenda filters.
- **Header Notification Center**: Dropdown menu alerting users about status updates (with read/unread states and deep links to requests).
- **SVG Analytics Visualization**: Real-time render charts tracking monthly trends and category distributions.
- **Mock Document Previewer**: Displays clean, printable paper previews (like doctor medical notes or event agendas) directly inside the details panel.
- **Client-Side CSV Export**: Instantly downloads a formatted CSV backup of your workspace archives.
- **Local Persistence**: Saves all requests, comments, notifications, and profile details in browser `localStorage`.

---

## 🛠️ Technology Stack

- **Structure**: HTML5 (Semantic elements)
- **Styling**: Vanilla CSS3 (CSS Custom Properties, Flexbox, CSS Grid, Backdrop blur effects)
- **Logic & State**: Pure Vanilla JavaScript (Client-side template engine, custom SVG builders)
- **Icons**: FontAwesome 6 (CDN)
- **Fonts**: Outfit & Inter (Google Fonts)

---

## 🚀 How to Run Locally

Since this is a client-side Single Page Application, it requires no build pipeline, Node modules, or package installs. 

You can run it in two ways:

### 1. Direct File Launch
Simply double-click the `index.html` file to open it directly in any modern web browser.

### 2. Simple Local Web Server (Recommended)
To prevent CORS restrictions on certain browser options and ensure clean routing, serve the folder using Python:

```bash
# In the repository root directory
python -m http.server 8000
```
Then visit: **[http://localhost:8000](http://localhost:8000)** in your browser.

---

## 📁 Repository Structure

- `index.html` — Layout grid, modals, details drawer, and notification structures.
- `style.css` — Custom glassmorphism, responsive queries, and sun/moon toggle styling variables.
- `app.js` — Reactive state engine, calendar loaders, custom SVG charts, and local storage syncs.
- `.gitignore` — Ignores local editor configurations and system logs.
