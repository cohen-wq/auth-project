import React, { useState } from "react";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState("signin"); // 'signin' or 'create'
  const [currentPage, setCurrentPage] = useState("dashboard"); // 'dashboard' | 'bookings' | 'features' | 'calendar' | 'payments' | 'clients' | 'assistant'

  // ---------------- AUTH HANDLERS ----------------
  const handleSignIn = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  // ---------------- NAV HANDLER ----------------
  const handleNavClick = (page) => {
    if (!isAuthenticated) return;
    setCurrentPage(page);
  };

  // ---------------- RENDER ----------------
  if (!isAuthenticated) {
    // AUTH SCREEN ONLY UNTIL LOGGED IN
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
        <div className="w-full max-w-md rounded-3xl bg-slate-900/70 border border-slate-800 shadow-2xl shadow-slate-950 p-6">
          <div className="flex justify-between mb-6">
            <button
              onClick={() => setAuthMode("signin")}
              className={`flex-1 px-3 py-2 text-sm rounded-2xl transition ${
                authMode === "signin"
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-500/40"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthMode("create")}
              className={`flex-1 ml-3 px-3 py-2 text-sm rounded-2xl transition ${
                authMode === "create"
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-500/40"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              Create Account
            </button>
          </div>
          <h1 className="text-xl font-semibold mb-1">
            {authMode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-xs text-slate-400 mb-6">
            {authMode === "signin"
              ? "Sign in to preview the live demo dashboard clients will see."
              : "Add your details to unlock the full multi-page demo experience."}
          </p>
          {authMode === "signin" ? (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs mb-1 text-slate-300">Email</label>
                <input
                  type="email"
                  required
                  className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 placeholder:text-slate-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  required
                  className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 placeholder:text-slate-500"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 rounded-2xl bg-sky-500 hover:bg-sky-400 text-sm font-medium py-2.5 transition shadow-md shadow-sky-500/20"
              >
                Sign In & Open Dashboard
              </button>
              <p className="text-[10px] text-slate-500 text-center mt-2">
                Dashboard and all sections stay locked until you sign in or
                create an account.
              </p>
            </form>
          ) : (
            <form onSubmit={handleCreateAccount} className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-xs mb-1 text-slate-300">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 placeholder:text-slate-500"
                    placeholder="First name"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs mb-1 text-slate-300">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 placeholder:text-slate-500"
                    placeholder="Last name"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 placeholder:text-slate-500"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  required
                  className="w-full rounded-2xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500 placeholder:text-slate-500"
                  placeholder="Choose a strong password"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 rounded-2xl bg-sky-500 hover:bg-sky-400 text-sm font-medium py-2.5 transition shadow-md shadow-sky-500/20"
              >
                Create Account & Open Dashboard
              </button>
              <p className="text-[10px] text-slate-500 text-center mt-2">
                Once you create an account, the full multi-page demo unlocks.
              </p>
            </form>
          )}
        </div>
      </div>
    );
  }

  // AFTER AUTHENTICATION: FULL MULTI-PAGE DEMO
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="px-5 py-4 border-b border-slate-800">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Demo App
          </div>
          <div className="text-lg font-semibold">Client Console</div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          <NavItem
            label="Dashboard"
            active={currentPage === "dashboard"}
            onClick={() => handleNavClick("dashboard")}
          />
          <NavItem
            label="Bookings"
            active={currentPage === "bookings"}
            onClick={() => handleNavClick("bookings")}
          />
          <NavItem
            label="Features"
            active={currentPage === "features"}
            onClick={() => handleNavClick("features")}
          />
          <div className="mt-4 mb-1 text-[10px] uppercase tracking-[0.15em] text-slate-500 px-2">
            Operations
          </div>
          <NavItem
            label="Calendar"
            active={currentPage === "calendar"}
            onClick={() => handleNavClick("calendar")}
          />
          <NavItem
            label="Payments"
            active={currentPage === "payments"}
            onClick={() => handleNavClick("payments")}
          />
          <NavItem
            label="Clients"
            active={currentPage === "clients"}
            onClick={() => handleNavClick("clients")}
          />
          <NavItem
            label="Assistant"
            active={currentPage === "assistant"}
            onClick={() => handleNavClick("assistant")}
          />
        </nav>
        <div className="px-4 py-3 border-t border-slate-800 text-[11px] text-slate-500">
          Logged in to demo mode.
          <br />
          Ask about: revenue, bookings, payments, and more.
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/70 backdrop-blur-sm">
          <div className="text-sm text-slate-400">
            {currentPage === "dashboard" && "Overview of live performance"}
            {currentPage === "bookings" && "Booking pipeline and activity"}
            {currentPage === "features" && "Highlights your business can use"}
            {currentPage === "calendar" &&
              "Full calendar view for calls, walkthroughs, and follow-ups"}
            {currentPage === "payments" &&
              "Sample payment flow and revenue snapshot"}
            {currentPage === "clients" &&
              "At-a-glance view of each client in the system"}
            {currentPage === "assistant" &&
              "Demo chat assistant that could connect to your data and answer questions"}
          </div>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-xs px-3 py-1.5 rounded-2xl border border-slate-700 hover:border-slate-500 hover:bg-slate-900/60 transition"
          >
            Sign Out
          </button>
        </header>

        {/* Actual page */}
        <section className="flex-1 overflow-y-auto p-6">
          {currentPage === "dashboard" && <DashboardPage />}
          {currentPage === "bookings" && <BookingsPage />}
          {currentPage === "features" && <FeaturesPage />}
          {currentPage === "calendar" && <CalendarPage />}
          {currentPage === "payments" && <PaymentsPage />}
          {currentPage === "clients" && <ClientsPage />}
          {currentPage === "assistant" && <AssistantPage />}
        </section>
      </main>
    </div>
  );
}

// --------------- REUSABLE COMPONENTS ----------------
function NavItem({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl border text-left transition ${
        active
          ? "bg-sky-500/10 border-sky-500/60 text-sky-100 shadow-lg shadow-sky-500/30"
          : "border-transparent text-slate-300 hover:bg-slate-900 hover:border-slate-700"
      }`}
    >
      <span>{label}</span>
      <span className="text-[10px] text-slate-500">{active ? "•" : ""}</span>
    </button>
  );
}

// --------------- DASHBOARD DATA & HELPERS ----------------
const initialEvents = [
  {
    id: 1,
    date: formatDateKey(new Date()),
    time: "09:30",
    title: "Intro call",
    client: "Northway Coffee",
  },
  {
    id: 2,
    date: formatDateKey(new Date()),
    time: "13:00",
    title: "Website walkthrough",
  },
  {
    id: 3,
    date: formatDateKey(
      new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate() + 1
      )
    ),
    time: "11:00",
    title: "Proposal review",
    client: "Peerless Plumbing",
  },
];

const fakeInboxMessages = [
  {
    id: 1,
    from: "Derek · Northway Coffee",
    subject: "Quick question about the booking widget",
    preview:
      "Hey, loving the layout so far. Is it possible to show peak hours on the dashboard for my team?",
    time: "2:41 PM",
    status: "New",
  },
  {
    id: 2,
    from: "Jim · Premier Lawn & Turf",
    subject: "Can we add seasonal promos?",
    preview:
      "I was thinking about a banner that automatically changes for spring / summer services.",
    time: "11:06 AM",
    status: "Replied",
  },
  {
    id: 3,
    from: "Anna · Local Fitness Studio",
    subject: "Membership signups look great",
    preview:
      "The new flow is way smoother. Curious if we can see abandoned signups somewhere too.",
    time: "Yesterday",
    status: "Waiting",
  },
];

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDaysForMonth(monthDate) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstWeekday = firstDay.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstWeekday; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(new Date(year, month, d));
  }
  return days;
}

// --------------- DASHBOARD PAGE ----------------
function DashboardPage() {
  const [events, setEvents] = useState(initialEvents);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const eventsForSelectedDate = events.filter(
    (e) => e.date === formatDateKey(selectedDate)
  );

  const handleAddEvent = (newEvent) => {
    setEvents((prev) => [...prev, newEvent]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Dashboard</h2>
        <p className="text-xs text-slate-400">
          High-level snapshot of how the business is performing, plus today&apos;s
          schedule and live client inbox.
        </p>
      </div>
      <StatsRow />
      {/* Row: Chart + Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
        <div className="md:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <h3 className="text-sm font-medium">Weekly Revenue Trend</h3>
              <p className="text-[11px] text-slate-500">
                Fake sample data to visualize what a live integration could show.
              </p>
            </div>
            <span className="text-[10px] px-2 py-1 rounded-full bg-slate-800 text-slate-400">
              Demo View
            </span>
          </div>
          <FakeBarChart />
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h3 className="text-sm font-medium">Quick Insights</h3>
          <InsightRow label="Return visitors" value="64%" trend="+8.2%" />
          <InsightRow label="Avg. session time" value="3m 27s" trend="+12.5%" />
          <InsightRow label="Booking conversion" value="4.1%" trend="+1.3%" />
        </div>
      </div>
      {/* Row: Calendar + Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <CalendarCard
            events={events}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            currentMonth={currentMonth}
            setCurrentMonth={setCurrentMonth}
            onAddEvent={handleAddEvent}
            eventsForSelectedDate={eventsForSelectedDate}
          />
        </div>
        <div>
          <InboxCard messages={fakeInboxMessages} />
        </div>
      </div>
    </div>
  );
}

// --------------- CALENDAR PAGE (FULL VIEW) ----------------
function CalendarPage() {
  const [events, setEvents] = useState(initialEvents);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const eventsForSelectedDate = events.filter(
    (e) => e.date === formatDateKey(selectedDate)
  );

  const handleAddEvent = (newEvent) => {
    setEvents((prev) => [...prev, newEvent]);
  };

  const upcoming = [...events]
    .filter(
      (e) => new Date(e.date) >= new Date(new Date().toDateString())
    )
    .sort((a, b) => (a.date > b.date ? 1 : -1))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold mb-1">Calendar</h2>
          <p className="text-xs text-slate-400">
            Full calendar view for calls, walkthroughs, follow-ups, and renewals.
          </p>
        </div>
        <div className="flex gap-2 text-[10px] text-slate-400">
          <span className="px-2 py-0.5 rounded-full border border-emerald-500/50 text-emerald-300">
            • Confirmed
          </span>
          <span className="px-2 py-0.5 rounded-full border border-amber-500/50 text-amber-300">
            • Tentative
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <CalendarCard
            events={events}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            currentMonth={currentMonth}
            setCurrentMonth={setCurrentMonth}
            onAddEvent={handleAddEvent}
            eventsForSelectedDate={eventsForSelectedDate}
          />
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="text-sm font-medium mb-2">Upcoming highlights</h3>
            <div className="space-y-2 text-xs">
              {upcoming.length === 0 && (
                <div className="text-[11px] text-slate-500 border border-dashed border-slate-700 rounded-2xl px-3 py-2">
                  No upcoming events. Use the form to seed example calls and
                  follow-ups.
                </div>
              )}
              {upcoming.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between rounded-2xl bg-slate-950/60 border border-slate-800 px-3 py-2"
                >
                  <div>
                    <div className="text-[11px] text-slate-300">
                      {new Date(ev.date).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      · {ev.time}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {ev.title} — {ev.client}
                    </div>
                  </div>
                  <div className="h-5 w-5 rounded-full border border-emerald-500/60 flex items-center justify-center text-[10px] text-emerald-300">
                    •
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 text-[11px] text-slate-400">
            In a full build, this calendar could sync with tools the business
            already uses (Google Calendar, Outlook, etc.) so they never double-book.
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------- CALENDAR CARD (REUSED) ----------------
function CalendarCard({
  events,
  selectedDate,
  setSelectedDate,
  currentMonth,
  setCurrentMonth,
  onAddEvent,
  eventsForSelectedDate,
}) {
  const [form, setForm] = useState({
    date: formatDateKey(selectedDate),
    time: "09:00",
    title: "",
    client: "",
  });

  const monthLabel = currentMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const days = getDaysForMonth(currentMonth);
  const todayKey = formatDateKey(new Date());
  const selectedKey = formatDateKey(selectedDate);

  const handleDayClick = (day) => {
    if (!day) return;
    setSelectedDate(day);
    setForm((prev) => ({
      ...prev,
      date: formatDateKey(day),
    }));
  };

  const handleMonthChange = (direction) => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev.getFullYear(), prev.getMonth() + direction, 1);
      return newMonth;
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "date" && value) {
      const [y, m, d] = value.split("-");
      const updated = new Date(Number(y), Number(m) - 1, Number(d));
      setSelectedDate(updated);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const newEvent = {
      id: Date.now(),
      date: form.date,
      time: form.time || "09:00",
      title: form.title.trim(),
      client: form.client.trim() || "Client",
    };
    onAddEvent(newEvent);
    setForm((prev) => ({
      ...prev,
      title: "",
      client: "",
    }));
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium">Calendar & Schedule</h3>
          <p className="text-[11px] text-slate-500">
            Drop in calls, walkthroughs, and follow-ups so nothing slips.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => handleMonthChange(-1)}
            className="px-2 py-1 rounded-full border border-slate-700 hover:bg-slate-900"
          >
            ‹
          </button>
          <span className="text-slate-300">{monthLabel}</span>
          <button
            onClick={() => handleMonthChange(1)}
            className="px-2 py-1 rounded-full border border-slate-700 hover:bg-slate-900"
          >
            ›
          </button>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="border border-slate-800 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-7 text-[10px] bg-slate-900/80 text-slate-400">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="px-2 py-1 text-center">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 text-xs bg-slate-950/60">
          {days.map((day, idx) => {
            if (!day) {
              return (
                <div
                  key={idx}
                  className="h-9 border-t border-slate-900 bg-slate-950/40"
                />
              );
            }
            const key = formatDateKey(day);
            const isToday = key === todayKey;
            const isSelected = key === selectedKey;
            const dayEvents = events.filter((e) => e.date === key);
            return (
              <button
                key={idx}
                onClick={() => handleDayClick(day)}
                className={`h-9 border-t border-slate-900 flex flex-col items-center justify-center transition ${
                  isSelected
                    ? "bg-sky-500/20 text-sky-100"
                    : "hover:bg-slate-900/80 text-slate-200"
                }`}
              >
                <span
                  className={`leading-none mb-0.5 ${
                    isToday && !isSelected ? "text-sky-400 font-medium" : ""
                  }`}
                >
                  {day.getDate()}
                </span>
                {dayEvents.length > 0 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day + form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] text-slate-400">Selected day</div>
              <div className="text-sm font-medium text-slate-100">
                {selectedDate.toLocaleDateString(undefined, {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </div>
            </div>
            <div className="text-[10px] text-slate-500">
              {eventsForSelectedDate.length} scheduled
            </div>
          </div>
          <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
            {eventsForSelectedDate.length === 0 && (
              <div className="text-[11px] text-slate-500 border border-dashed border-slate-700 rounded-2xl px-3 py-2">
                No events yet. Use the form to add a call, walkthrough, or follow-up.
              </div>
            )}
            {eventsForSelectedDate
              .sort((a, b) => (a.time > b.time ? 1 : -1))
              .map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between rounded-2xl bg-slate-900/80 border border-slate-800 px-3 py-2"
                >
                  <div>
                    <div className="text-[11px] text-slate-300">
                      {ev.time} · {ev.title}
                    </div>
                    <div className="text-[10px] text-slate-500">{ev.client}</div>
                  </div>
                  <div className="h-5 w-5 rounded-full border border-emerald-500/60 flex items-center justify-center text-[10px] text-emerald-300">
                    •
                  </div>
                </div>
              ))}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="text-[11px] text-slate-400">Add event</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] mb-1 text-slate-400">Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleFormChange}
                className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-[10px] mb-1 text-slate-400">Time</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleFormChange}
                className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] mb-1 text-slate-400">
              Title (call, walkthrough, etc.)
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleFormChange}
              placeholder="Strategy call, site review..."
              className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="block text-[10px] mb-1 text-slate-400">Client name</label>
            <input
              type="text"
              name="client"
              value={form.client}
              onChange={handleFormChange}
              placeholder="Client or business"
              className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
            />
          </div>
          <button
            type="submit"
            className="mt-1 w-full rounded-2xl bg-sky-500 hover:bg-sky-400 text-[11px] font-medium py-1.5 transition shadow-md shadow-sky-500/20"
          >
            Save event to calendar
          </button>
        </form>
      </div>
    </div>
  );
}

// --------------- INBOX CARD ----------------
function InboxCard({ messages }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-sm font-medium">Client Inbox</h3>
          <p className="text-[11px] text-slate-500">
            Recent questions and ideas from active clients.
          </p>
        </div>
        <span className="text-[10px] px-2 py-1 rounded-full bg-slate-800 text-slate-400">
          Demo Messages
        </span>
      </div>
      <div className="flex-1 space-y-2 overflow-y-auto pr-1 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2 hover:border-sky-500/60 hover:bg-slate-900 transition"
          >
            <div className="flex items-center justify-between mb-0.5">
              <div className="text-[11px] font-medium text-slate-100 truncate">
                {msg.subject}
              </div>
              <div className="text-[10px] text-slate-500 ml-2">{msg.time}</div>
            </div>
            <div className="text-[10px] text-slate-400 mb-0.5 truncate">
              from {msg.from}
            </div>
            <div className="text-[10px] text-slate-500 line-clamp-2">
              {msg.preview}
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full border ${
                  msg.status === "New"
                    ? "border-emerald-500/60 text-emerald-400"
                    : msg.status === "Replied"
                    ? "border-sky-500/60 text-sky-400"
                    : "border-amber-500/60 text-amber-300"
                }`}
              >
                {msg.status}
              </span>
              <button className="text-[10px] text-sky-400 hover:text-sky-300">
                Open thread
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-2 mt-2 border-t border-slate-800 text-[10px] text-slate-500">
        In a real build, this would plug into email, forms, or chat widgets.
      </div>
    </div>
  );
}

// ---------- SMALL UI PIECES ----------
function StatsRow() {
  const cards = [
    { label: "Weekly revenue", value: "$14,280", change: "+12.4%" },
    { label: "New leads", value: "38", change: "+6 this week" },
    { label: "Bookings", value: "21", change: "+4 confirmed" },
    { label: "Conversion rate", value: "4.1%", change: "+0.6 pts" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((card, i) => (
        <div
          key={i}
          className="rounded-3xl border border-slate-800 bg-slate-900/70 p-3"
        >
          <div className="text-[11px] text-slate-400 mb-1">{card.label}</div>
          <div className="text-sm font-semibold">{card.value}</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">
            {card.change}
          </div>
        </div>
      ))}
    </div>
  );
}

function FakeBarChart() {
  const bars = [40, 65, 52, 80, 55, 72, 90]; // fake values
  return (
    <div className="h-40 flex items-end gap-2 mt-2">
      {bars.map((height, i) => (
        <div key={i} className="flex-1 flex flex-col justify-end">
          <div
            className="rounded-t-2xl rounded-b-sm bg-sky-500/80"
            style={{ height: `${height}%` }}
          />
        </div>
      ))}
    </div>
  );
}

function InsightRow({ label, value, trend }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-900/80 border border-slate-800 px-3 py-2">
      <div>
        <div className="text-xs text-slate-300">{label}</div>
        <div className="text-[11px] text-slate-500">Demo sample metric</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-semibold">{value}</div>
        <div className="text-[10px] text-emerald-400">{trend}</div>
      </div>
    </div>
  );
}

// --------------- OTHER PAGES ----------------
function BookingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Bookings</h2>
        <p className="text-xs text-slate-400">
          Sample pipeline showing how leads move from first contact to closed.
        </p>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 overflow-hidden">
        <div className="grid grid-cols-4 gap-4 text-xs font-medium text-slate-400 border-b border-slate-800 pb-2 mb-2">
          <div>Client</div>
          <div>Status</div>
          <div>Value</div>
          <div>Last Activity</div>
        </div>
        {[
          {
            client: "Northway Coffee",
            status: "Discovery Call",
            value: "$1,250 / mo",
            activity: "2 hours ago",
          },
          {
            client: "Premier Lawn & Turf",
            status: "Proposal Sent",
            value: "$850 / mo",
            activity: "Yesterday",
          },
          {
            client: "Peerless Plumbing",
            status: "In Review",
            value: "$1,600 / mo",
            activity: "2 days ago",
          },
          {
            client: "Local Fitness Studio",
            status: "Closed Won",
            value: "$2,100 / mo",
            activity: "This week",
          },
        ].map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-4 gap-4 text-xs py-2 rounded-2xl hover:bg-slate-900/80 transition"
          >
            <div className="font-medium text-slate-100">{row.client}</div>
            <div className="text-[11px] text-sky-400">{row.status}</div>
            <div className="text-[11px] text-emerald-400">{row.value}</div>
            <div className="text-[11px] text-slate-400">{row.activity}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Features</h2>
        <p className="text-xs text-slate-400">
          A simple way to show business owners what they get out of the build.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FeatureCard
          title="Automated lead capture"
          description="Every form, call, and message is tracked and pushed into one simple view so nothing slips through."
          tag="Top Seller"
        />
        <FeatureCard
          title="Real-time performance"
          description="See which campaigns, pages, and offers are bringing in actual revenue instead of guessing."
          tag="Analytics"
        />
        <FeatureCard
          title="Ready-to-scale foundations"
          description="The site is built to plug into future tools (ads, AI chat, SMS, email) without rebuilding everything."
          tag="Future-Proof"
        />
      </div>
    </div>
  );
}

function FeatureCard({ title, description, tag }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between">
      <div>
        <div className="text-[11px] inline-flex px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 mb-2">
          {tag}
        </div>
        <h3 className="text-sm font-semibold mb-1">{title}</h3>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <div className="text-[10px] text-slate-500 mt-3">
        Built to plug into ads, AI assistants, SMS, and more.
      </div>
    </div>
  );
}

// --------------- PAYMENTS PAGE ----------------
const fakeTransactions = [
  {
    id: 1,
    date: "2026-01-01",
    client: "Northway Coffee",
    method: "Card · **** 1420",
    status: "Succeeded",
    amount: "$420.00",
  },
  {
    id: 2,
    date: "2025-12-30",
    client: "Premier Lawn & Turf",
    method: "Invoice",
    status: "Pending",
    amount: "$950.00",
  },
  {
    id: 3,
    date: "2025-12-28",
    client: "Peerless Plumbing",
    method: "Card · **** 8842",
    status: "Succeeded",
    amount: "$1,600.00",
  },
  {
    id: 4,
    date: "2025-12-27",
    client: "Local Fitness Studio",
    method: "Bank transfer",
    status: "Failed",
    amount: "$2,100.00",
  },
];

function PaymentsPage() {
  const [mockPayment, setMockPayment] = useState({
    client: "",
    amount: "",
    description: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMockPayment((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mockPayment.client || !mockPayment.amount) return;
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold mb-1">Payments</h2>
          <p className="text-xs text-slate-400">
            Example of how you could connect revenue directly into this dashboard.
          </p>
        </div>
        <div className="text-[11px] text-slate-500">
          In production, this would plug into Stripe, Square, or whatever they use
          today.
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <PaymentStat
              label="Processed this month"
              value="$6,420.00"
              change="+18.3%"
            />
            <PaymentStat
              label="Pending invoices"
              value="$1,750.00"
              change="3 open"
            />
            <PaymentStat
              label="Failed charges"
              value="2"
              change="Auto-retry enabled"
            />
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium">Recent transactions</h3>
              <span className="text-[10px] text-slate-500">
                Demo data — not connected to real payments
              </span>
            </div>
            <div className="grid grid-cols-5 gap-3 text-[11px] text-slate-400 border-b border-slate-800 pb-2 mb-2">
              <div>Date</div>
              <div>Client</div>
              <div>Method</div>
              <div>Status</div>
              <div className="text-right">Amount</div>
            </div>
            <div className="space-y-1 text-xs">
              {fakeTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="grid grid-cols-5 gap-3 py-2 rounded-2xl hover:bg-slate-900/80 transition"
                >
                  <div className="text-[11px] text-slate-300">
                    {new Date(tx.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <div className="text-[11px] text-slate-100">{tx.client}</div>
                  <div className="text-[11px] text-slate-400">{tx.method}</div>
                  <div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full border ${
                        tx.status === "Succeeded"
                          ? "border-emerald-500/60 text-emerald-400"
                          : tx.status === "Pending"
                          ? "border-amber-500/60 text-amber-300"
                          : "border-rose-500/60 text-rose-300"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>
                  <div className="text-right text-[11px] text-slate-100">
                    {tx.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Mock checkout */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 text-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-medium mb-1">Example payment form</h3>
            <p className="text-[11px] text-slate-500 mb-3">
              A lightweight example of what an embedded checkout or invoice page
              could look like.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2">
              <div>
                <label className="block text-[10px] mb-1 text-slate-400">
                  Client name
                </label>
                <input
                  type="text"
                  name="client"
                  value={mockPayment.client}
                  onChange={handleChange}
                  placeholder="Northway Coffee"
                  className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[10px] mb-1 text-slate-400">
                  Amount
                </label>
                <input
                  type="number"
                  name="amount"
                  value={mockPayment.amount}
                  onChange={handleChange}
                  placeholder="500.00"
                  min="0"
                  step="0.01"
                  className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[10px] mb-1 text-slate-400">
                  Description
                </label>
                <input
                  type="text"
                  name="description"
                  value={mockPayment.description}
                  onChange={handleChange}
                  placeholder="Monthly retainer, initial build, etc."
                  className="w-full rounded-2xl bg-slate-950 border border-slate-700 px-2 py-1.5 text-[11px] outline-none focus:border-sky-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-2 py-2">
                  <div className="text-[10px] text-slate-400">
                    Card preview
                  </div>
                  <div className="text-[11px] text-slate-200 mt-1">
                    **** 4242
                  </div>
                  <div className="text-[10px] text-slate-500">
                    12/29 · CVC •••
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-2 py-2">
                  <div className="text-[10px] text-slate-400">
                    Charge summary
                  </div>
                  <div className="text-[11px] text-slate-200 mt-1">
                    {mockPayment.amount
                      ? `$${Number(mockPayment.amount).toFixed(2)}`
                      : "$0.00"}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Fees + payout timing
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-[11px] font-medium py-1.5 transition shadow-md shadow-emerald-500/20"
              >
                Simulate Payment
              </button>
              {showSuccess && (
                <div className="mt-2 text-[11px] text-emerald-300 border border-emerald-500/60 rounded-2xl px-3 py-2 bg-emerald-950/30">
                  Payment succeeded (demo only). In production, this would create
                  a real charge and push into the transactions table.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentStat({ label, value, change }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-3">
      <div className="text-[11px] text-slate-400 mb-1">{label}</div>
      <div className="text-sm font-semibold text-slate-100">{value}</div>
      <div className="text-[10px] text-emerald-400 mt-0.5">{change}</div>
    </div>
  );
}

// --------------- CLIENTS PAGE ----------------
function ClientsPage() {
  const clients = [
    {
      name: "Northway Coffee",
      type: "Local coffee shop",
      status: "Active · Retainer",
      mrr: "$1,250 / mo",
      focus: "Online orders + morning rush",
    },
    {
      name: "Premier Lawn & Turf",
      type: "Home services",
      status: "Active · Build + Ads",
      mrr: "$850 / mo",
      focus: "Seasonal promos + quote requests",
    },
    {
      name: "Peerless Plumbing",
      type: "Trades",
      status: "In review",
      mrr: "$1,600 / mo",
      focus: "Emergency calls + form submissions",
    },
    {
      name: "Local Fitness Studio",
      type: "Gym / Studio",
      status: "Closed · Ongoing",
      mrr: "$2,100 / mo",
      focus: "Membership signups + trials",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold mb-1">Clients</h2>
          <p className="text-xs text-slate-400">
            Each client gets a clear view of what you&apos;re doing for them and
            what it&apos;s generating.
          </p>
        </div>
        <div className="text-[11px] text-slate-500">
          In a full build, this ties into contacts, invoices, and activity logs.
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {clients.map((c) => (
          <div
            key={c.name}
            className="rounded-3xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold text-slate-100">
                  {c.name}
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/60 text-emerald-300">
                  {c.mrr}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 mb-2">{c.type}</div>
              <div className="text-[11px] text-sky-400 mb-2">{c.status}</div>
              <div className="text-[11px] text-slate-400">
                Focus: <span className="text-slate-200">{c.focus}</span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500">
              <span>View performance, bookings, and payments.</span>
              <button className="text-sky-400 hover:text-sky-300">
                Open client
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --------------- ASSISTANT PAGE (CHATBOT DEMO) ----------------
function AssistantPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hey! I’m your site assistant. Ask me about bookings, payments, or how this dashboard works.",
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const newUserMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
      timestamp: "Just now",
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");

    const botText = generateBotReply(trimmed);
    const newBotMessage = {
      id: Date.now() + 1,
      sender: "bot",
      text: botText,
      timestamp: "Just now",
    };
    setTimeout(() => {
      setMessages((prev) => [...prev, newBotMessage]);
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Assistant</h2>
        <p className="text-xs text-slate-400">
          Demo chat assistant that can answer questions about bookings, payments, and
          what this system can do for a business.
        </p>
      </div>
      <div className="h-full flex flex-col gap-4 min-h-[350px]">
        {/* Chat window */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/60 flex flex-col">
          <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-slate-100">
                Site Assistant (Demo)
              </div>
              <div className="text-[11px] text-slate-500">
                Ask things like “How do bookings work?” or “What happens when a payment fails?”
              </div>
            </div>
            <div className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
              Not connected to real AI
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 border text-[11px] leading-snug ${
                    msg.sender === "user"
                      ? "bg-sky-500 text-white border-sky-400 rounded-br-sm"
                      : "bg-slate-900 text-slate-100 border-slate-700 rounded-bl-sm"
                  }`}
                >
                  <div>{msg.text}</div>
                  <div className="mt-1 text-[9px] opacity-70">
                    {msg.sender === "user" ? "You" : "Assistant"} · {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <form
            onSubmit={handleSend}
            className="border-t border-slate-800 px-3 py-2 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type a question (e.g. “How would payments integrate?”)…'
              className="flex-1 rounded-2xl bg-slate-950 border border-slate-700 px-3 py-2 text-[11px] outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              className="rounded-2xl bg-sky-500 hover:bg-sky-400 text-[11px] font-medium px-3 py-2 transition shadow-md shadow-sky-500/20"
            >
              Send
            </button>
          </form>
        </div>
        {/* Side explanation for clients */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-4 text-[11px] space-y-3">
          <div>
            <div className="text-sm font-medium text-slate-100 mb-1">
              How this could work in production
            </div>
            <p className="text-slate-400">
              In a real build, this assistant would connect to an AI model and the
              business&apos;s data: bookings, payments, FAQs, and past conversations.
            </p>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-400">
            <li>Answer common questions 24/7 (pricing, hours, services).</li>
            <li>Help customers reschedule bookings without calling.</li>
            <li>Capture leads when staff are busy or closed.</li>
            <li>Push conversations into email or a CRM if needed.</li>
          </ul>
          <p className="text-slate-500">
            For this demo, replies are scripted — the goal is to show layout and
            experience. Wiring it to an AI/LLM is a next step.
          </p>
        </div>
      </div>
    </div>
  );
}

function generateBotReply(userText) {
  const text = userText.toLowerCase();
  if (text.includes("booking") || text.includes("schedule")) {
    return (
      "Bookings here would sync with the calendar and pipeline you saw on the dashboard. " +
      "Customers could pick a time, you get notified, and it shows up in your schedule automatically."
    );
  }
  if (text.includes("payment") || text.includes("pay") || text.includes("invoice")) {
    return (
      "Payments can be routed through providers like Stripe or Square. " +
      "This dashboard would show what was paid, what’s pending, and any failed charges that need follow-up."
    );
  }
  if (text.includes("hours") || text.includes("open") || text.includes("time")) {
    return (
      "The assistant can answer simple questions like hours, location, and services from a small FAQ we keep up to date."
    );
  }
  if (text.includes("how") && text.includes("work")) {
    return (
      "Behind the scenes, this demo would connect to your website forms, booking tool, and payment provider. " +
      "The assistant sits on top of that to help customers and surface key info to your team."
    );
  }
  if (text.includes("ai") || text.includes("chatbot") || text.includes("assistant")) {
    return (
      "This is a demo version. In production, the assistant could use an AI model and your business data to answer more specific questions."
    );
  }
  return (
    "Great question. In a real setup, I’d be connected to your bookings, payments, and FAQs so I could answer with detail. " +
    "For the demo, I’m just giving you a feel for the experience."
  );
}

export default App;