import { useState, useEffect } from "react";
import { getOrders, getCalls, saveCall } from "./api/ariaApi";
import {
  LayoutDashboard,
  Phone,
  History,
  Settings,
  Headphones,
  Mic,
  MicOff,
  PhoneOff,
  Activity,
  Users,
  CheckCircle,
  Clock,
  ShoppingBag,
  Volume2,
  RotateCcw,
  MessageSquare,
  Sparkles,
  ChevronRight,
  CircleHelp,
} from "lucide-react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isCalling, setIsCalling] = useState(false);

  const [speed, setSpeed] = useState(1);
  const [tone, setTone] = useState("Friendly");
  const [voice, setVoice] = useState("Aria Voice 1");
  const [language, setLanguage] = useState("Auto-detect");
  const [replyLength, setReplyLength] = useState("Short");
  const [instructions, setInstructions] = useState("");

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Live Call", icon: Phone },
    { name: "Call History", icon: History },
    { name: "Voice Settings", icon: Settings },
    { name: "Orders", icon: ShoppingBag },
  ];

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  const [calls, setCalls] = useState([]);
  const [callsLoading, setCallsLoading] = useState(true);
  const [callsError, setCallsError] = useState("");

  const [savingCall, setSavingCall] = useState(false);
  const [callMessage, setCallMessage] = useState("");

  async function fetchOrders() {
    try {
      setOrdersLoading(true);
      setOrdersError("");

      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      setOrdersError(error.message);
    } finally {
      setOrdersLoading(false);
    }
  }
  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchCalls() {
    try {
      setCallsLoading(true);
      setCallsError("");

      const data = await getCalls();
      setCalls(data);
    } catch (error) {
      setCallsError(error.message);
    } finally {
      setCallsLoading(false);
    }
  }

  useEffect(() => {
    fetchCalls();
  }, []);

  async function endDemoCall() {
    setIsCalling(false);
    setSavingCall(true);
    setCallMessage("");

    const newCall = {
      call_id: `CALL-${Date.now()}`,
      customer: "Demo Customer",
      intent: "General Inquiry",
      language: "English",
      status: "Resolved",
    };

    try {
      await saveCall(newCall);
      setCallMessage("Call saved successfully!");
      await fetchCalls();
    } catch (error) {
      setCallMessage(`Could not save call: ${error.message}`);
    } finally {
      setSavingCall(false);
    }
  }

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>
          <div>
            <h2>
              aria<span>.</span>
            </h2>
            <p>AI VOICE ASSISTANT</p>
          </div>
        </div>

        <div className="workspace">
          <div className="workspace-avatar">A</div>
          <div>
            <h4>Aura Skincare</h4>
            <p>Support Workspace</p>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {item.name === "Live Call" && <span className="nav-dot"></span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <CircleHelp size={21} />
            <h4>Need help?</h4>
            <p>Manage your AI support experience.</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">SM</div>
            <div>
              <h4>Support Manager</h4>
              <p>Administrator</p>
            </div>
            <Settings size={17} />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {activePage}</p>
            <h2>{activePage}</h2>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span></span>
              System Online
            </div>
            <div className="top-avatar">SM</div>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <div className="page-content">
            <section className="welcome-section">
              <div>
                <p className="eyebrow">MONDAY, DECEMBER 28</p>
                <h1>
                  Welcome back, Manager <span>✦</span>
                </h1>
                <p>Here's what's happening with your AI support agent today.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setActivePage("Live Call")}
              >
                <Phone size={17} />
                Start a call
              </button>
            </section>

            {/* STATISTICS */}
            <section className="stats-grid">
              <StatCard
                title="Total Calls"
                value="128"
                change="+12.5%"
                icon={Phone}
                color="purple"
              />
              <StatCard
                title="Resolved Calls"
                value="106"
                change="+8.2%"
                icon={CheckCircle}
                color="green"
              />
              <StatCard
                title="Avg. Response"
                value="1.4s"
                change="Fast"
                icon={Clock}
                color="blue"
              />
              <StatCard
                title="Active Customers"
                value="08"
                change="Live"
                icon={Users}
                color="orange"
              />
            </section>

            {/* MAIN GRID */}
            <section className="dashboard-grid">
              <div className="panel agent-panel">
                <div className="panel-heading">
                  <div>
                    <p className="eyebrow">YOUR AI ASSISTANT</p>
                    <h3>Meet Aria</h3>
                  </div>
                  <span className="online-badge">● Online</span>
                </div>

                <div className="aria-visual">
                  <div className="aria-orbit orbit-one"></div>
                  <div className="aria-orbit orbit-two"></div>
                  <div className="aria-circle">
                    <Sparkles size={45} />
                  </div>
                </div>

                <div className="aria-description">
                  <h2>Aria</h2>
                  <p>Your intelligent customer support companion.</p>
                  <div className="language-tags">
                    <span>English</span>
                    <span>Hindi</span>
                    <span>Hinglish</span>
                  </div>
                </div>

                <button
                  className="primary-button full-button"
                  onClick={() => setActivePage("Live Call")}
                >
                  <Phone size={17} />
                  Talk to Aria
                </button>
              </div>

              <div className="panel activity-panel">
                <div className="panel-heading">
                  <div>
                    <p className="eyebrow">PERFORMANCE</p>
                    <h3>Call Activity</h3>
                  </div>
                  <span className="period-tag">Last 7 days</span>
                </div>

                <div className="chart-summary">
                  <h2>
                    128 <span>calls</span>
                  </h2>
                  <p>Customer conversations handled</p>
                </div>

                <div className="bar-chart">
                  {[42, 65, 48, 85, 58, 95, 72].map((height, i) => (
                    <div className="bar-column" key={i}>
                      <div
                        className={`bar ${i === 5 ? "highlight-bar" : ""}`}
                        style={{ height: `${height}%` }}
                      ></div>
                      <span>
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="chart-footer">
                  <span>
                    <i className="legend-dot"></i> Calls handled
                  </span>
                  <span>Sample dashboard data</span>
                </div>
              </div>
            </section>

            {/* RECENT CALLS */}
            <section className="panel recent-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">CUSTOMER SUPPORT</p>
                  <h3>Recent Conversations</h3>
                </div>
                <button
                  className="text-button"
                  onClick={() => setActivePage("Call History")}
                >
                  View all <ChevronRight size={16} />
                </button>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>CALL ID</th>
                      <th>CUSTOMER</th>
                      <th>INTENT</th>
                      <th>LANGUAGE</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [
                        "CALL-001",
                        "Priya Sharma",
                        "Order Tracking",
                        "Hindi",
                        "Resolved",
                      ],
                      [
                        "CALL-002",
                        "Rahul Verma",
                        "Cancellation",
                        "English",
                        "Resolved",
                      ],
                      [
                        "CALL-003",
                        "Ananya Patel",
                        "Product Return",
                        "Hinglish",
                        "Transferred",
                      ],
                    ].map((call) => (
                      <tr key={call[0]}>
                        <td className="call-id">{call[0]}</td>
                        <td>{call[1]}</td>
                        <td>{call[2]}</td>
                        <td>{call[3]}</td>
                        <td>
                          <span
                            className={`status-tag ${
                              call[4] === "Resolved"
                                ? "resolved"
                                : "transferred"
                            }`}
                          >
                            {call[4]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="demo-note">
                Illustrative data — actual call records will be connected later.
              </p>
            </section>
          </div>
        )}

        {/* ORDERS PAGE */}
        {activePage === "Orders" && (
          <div className="page-content">
            <section className="welcome-section">
              <div>
                <p className="eyebrow">CUSTOMER MANAGEMENT</p>
                <h1>Customer Orders</h1>
                <p>Live order records from your MongoDB database.</p>
              </div>

              <button
                className="secondary-button"
                onClick={fetchOrders}
                disabled={ordersLoading}
              >
                {ordersLoading ? "Refreshing..." : "Refresh Orders"}
              </button>
            </section>

            <div className="panel recent-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">MONGODB DATABASE</p>
                  <h3>All Orders ({orders.length})</h3>
                </div>
              </div>

              {ordersLoading ? (
                <p>Loading orders...</p>
              ) : ordersError ? (
                <p role="alert">Error: {ordersError}</p>
              ) : orders.length === 0 ? (
                <p>No orders found.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>ORDER ID</th>
                        <th>CUSTOMER</th>
                        <th>PRODUCT</th>
                        <th>VALUE</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.order_id}>
                          <td className="call-id">{order.order_id}</td>
                          <td>{order.customer}</td>
                          <td>{order.item}</td>
                          <td>{order.value}</td>
                          <td>
                            <span className="status-tag resolved">
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* LIVE CALL PAGE */}
        {activePage === "Live Call" && (
          <div className="page-content">
            <section className="welcome-section">
              <div>
                <p className="eyebrow">VOICE INTERFACE</p>
                <h1>Talk to Aria</h1>
                <p>Test your AI customer support assistant.</p>
              </div>
              <span className="online-badge">● Ready</span>
            </section>

            <div className="panel call-panel">
              <div className="call-orb">
                <div className="aria-circle large-orb">
                  <Sparkles size={48} />
                </div>
              </div>

              <h2>
                Aria is {isCalling ? "ready to listen" : "waiting for you"}
              </h2>
              <p>
                {isCalling
                  ? "Demo call active. Real voice connection is coming in the next milestone."
                  : "Start a conversation with your AI assistant."}
              </p>

              <div className="call-status">
                <span className={isCalling ? "live-dot" : "idle-dot"}></span>
                {isCalling ? "Demo call active" : "Call not started"}
              </div>

              <div className="call-controls">
                <button
                  className="call-button start-call"
                  onClick={() => setIsCalling(true)}
                  disabled={isCalling}
                >
                  <Mic size={20} />
                  Start Call
                </button>
                <button
                  className="call-button end-call"
                  onClick={endDemoCall}
                  disabled={!isCalling || savingCall}
                >
                  <PhoneOff size={20} />
                  {savingCall ? "Saving..." : "End Call"}
                </button>

                {callMessage && (
                  <p role="status" className="demo-note">
                    {callMessage}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VOICE SETTINGS PAGE */}
        {activePage === "Voice Settings" && (
          <div className="page-content">
            <section className="welcome-section">
              <div>
                <p className="eyebrow">PERSONALIZE YOUR AI</p>
                <h1>Voice Control Panel</h1>
                <p>Configure how Aria communicates with customers.</p>
              </div>
              <button
                className="secondary-button"
                onClick={() => {
                  setSpeed(1);
                  setTone("Friendly");
                  setVoice("Aria Voice 1");
                  setLanguage("Auto-detect");
                  setReplyLength("Short");
                  setInstructions("");
                }}
              >
                <RotateCcw size={16} /> Reset defaults
              </button>
            </section>

            <div className="panel settings-panel">
              <div className="setting-group">
                <div className="setting-title">
                  <Volume2 size={20} />
                  <div>
                    <h3>Speech Speed</h3>
                    <p>Control how quickly Aria speaks.</p>
                  </div>
                </div>
                <div className="range-row">
                  <span>0.7x</span>
                  <input
                    type="range"
                    min="0.7"
                    max="1.3"
                    step="0.1"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                  />
                  <span>1.3x</span>
                  <strong>{speed.toFixed(1)}x</strong>
                </div>
              </div>

              <div className="setting-group">
                <div className="setting-title">
                  <MessageSquare size={20} />
                  <div>
                    <h3>Conversation Tone</h3>
                    <p>Choose Aria's communication style.</p>
                  </div>
                </div>
                <div className="option-row">
                  {["Friendly", "Formal", "Empathetic"].map((option) => (
                    <button
                      key={option}
                      className={`option-button ${
                        tone === option ? "selected" : ""
                      }`}
                      onClick={() => setTone(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-group">
                <div className="setting-title">
                  <Headphones size={20} />
                  <div>
                    <h3>Voice Selection</h3>
                    <p>Choose Aria's voice.</p>
                  </div>
                </div>
                <div className="option-row">
                  {["Aria Voice 1", "Aria Voice 2"].map((option) => (
                    <button
                      key={option}
                      className={`option-button ${
                        voice === option ? "selected" : ""
                      }`}
                      onClick={() => setVoice(option)}
                    >
                      {option}
                      <Volume2 size={15} />
                    </button>
                  ))}
                </div>
                <p className="setting-note">
                  Voice preview will be connected to the speech provider.
                </p>
              </div>

              <div className="setting-group">
                <div className="setting-title">
                  <MessageSquare size={20} />
                  <div>
                    <h3>Language</h3>
                    <p>Select the conversation language.</p>
                  </div>
                </div>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option>Auto-detect</option>
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Hinglish</option>
                </select>
              </div>

              <div className="setting-group">
                <div className="setting-title">
                  <Activity size={20} />
                  <div>
                    <h3>Reply Length</h3>
                    <p>Choose how detailed the responses should be.</p>
                  </div>
                </div>
                <div className="option-row">
                  {["Short", "Detailed"].map((option) => (
                    <button
                      key={option}
                      className={`option-button ${
                        replyLength === option ? "selected" : ""
                      }`}
                      onClick={() => setReplyLength(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="setting-group">
                <div className="setting-title">
                  <Sparkles size={20} />
                  <div>
                    <h3>Custom Instructions</h3>
                    <p>Add additional guidance for Aria.</p>
                  </div>
                </div>
                <textarea
                  placeholder="Example: Tell customers about this week's offer, 10% off orders above ₹999."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>

              <p className="setting-note">
                Settings are currently stored in this page's React state.
                Persistent storage and live voice updates will be implemented
                later.
              </p>
            </div>
          </div>
        )}

        {/* HISTORY PAGE */}
        {activePage === "Call History" && (
          <div className="page-content">
            <section className="welcome-section">
              <div>
                <p className="eyebrow">CUSTOMER INTERACTIONS</p>
                <h1>Call History</h1>
                <p>Review previous customer conversations.</p>
              </div>

              <button
                className="secondary-button"
                onClick={fetchCalls}
                disabled={callsLoading}
              >
                {callsLoading ? "Refreshing..." : "Refresh Calls"}
              </button>
            </section>

            <div className="panel recent-panel">
              <div className="panel-heading">
                <h3>All Conversations</h3>
                <span className="period-tag">{calls.length} calls</span>
              </div>

              {callsLoading ? (
                <p>Loading call history...</p>
              ) : callsError ? (
                <p role="alert">Error: {callsError}</p>
              ) : calls.length === 0 ? (
                <p>No call records found in the database yet.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>CALL ID</th>
                        <th>CUSTOMER</th>
                        <th>INTENT</th>
                        <th>LANGUAGE</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {calls.map((call) => {
                        const status = call.status || "Unknown";

                        return (
                          <tr key={call.call_id || call._id}>
                            <td className="call-id">{call.call_id || "N/A"}</td>
                            <td>{call.customer || "Unknown"}</td>
                            <td>{call.intent || "N/A"}</td>
                            <td>{call.language || "N/A"}</td>
                            <td>
                              <span
                                className={`status-tag ${
                                  status.toLowerCase() === "transferred"
                                    ? "transferred"
                                    : "resolved"
                                }`}
                              >
                                {status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        <footer className="footer">
          <span>© 2026 Aria AI · Aura Skincare</span>
          <span>AI Support Workspace</span>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="panel stat-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={21} />
      </div>
      <p>{title}</p>
      <div className="stat-bottom">
        <h2>{value}</h2>
        <span className="stat-change">{change}</span>
      </div>
    </div>
  );
}

export default App;
