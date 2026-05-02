"use client";

import { useState } from "react";
import axios from "axios";

export default function CyberversePage() {
  // Auth States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  
  // App Logic States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string } | null>(null);

  const handleSubmit = async (currentMode: string) => {
    setLoading(true);
    setMessage("Connecting...");
    
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/auth", {
        mode: currentMode,
        email,
        password,
        username: currentMode === "register" ? username : undefined
      });

      if (response.status === 200 || response.status === 201) {
        setIsLoggedIn(true);
        setUser({ name: username || email.split('@')[0] });
      }
      
      setMessage(response.data.message);
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || "Connection Failed!";
      setMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setMessage("Logged out of the stream.");
  };

  // --- SUB-COMPONENT: DASHBOARD ---
  const Dashboard = () => (
    <div style={styles.dashboardContainer}>
      <aside style={styles.sidebar}>
        <nav style={styles.nav}>
          <div style={styles.navItemActive}>LIVE STREAMS</div>
          <div style={styles.navItem}>ARCHIVES</div>
          <div style={styles.navItem}>NETWORK</div>
          <div style={styles.navItem} onClick={handleLogout}>DISCONNECT</div>
        </nav>
      </aside>

      <main style={styles.contentArea}>
        <div style={styles.welcomeBar}>
          <h2 style={{ margin: 0 }}>WELCOME, {user?.name?.toUpperCase()}</h2>
          <span style={styles.statusDot}>SYSTEM ONLINE</span>
        </div>

        <div style={styles.videoGrid}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={styles.videoCard}>
              <div style={styles.videoPlaceholder}>
                <span style={styles.playIcon}>▶</span>
              </div>
              <div style={styles.videoInfo}>
                <div style={{ color: "#00e5ff", fontSize: "14px" }}>FEED_00{i}.exe</div>
                <div style={{ color: "#666", fontSize: "12px" }}>UPLINK STABLE</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );

  // --- MAIN RENDER ---
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.logo}>SULASOK.STREAM</h1>
        {!isLoggedIn && (
          <button style={styles.signInBtn} onClick={() => handleSubmit("login")}>
            Sign in
          </button>
        )}
      </div>

      {!isLoggedIn ? (
        <div style={styles.mainContent}>
          <h2 style={styles.title}>SULASOK.STREAM</h2>
          <p style={styles.subtitle}>A personalized streaming service.</p>

          <div style={styles.formContainer}>
            <div style={styles.formBox}>
              <h3 style={styles.boxTitle}>CREATE A NEW WORLD</h3>
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
              <input type="password" placeholder="Create Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
              <input type="text" placeholder="Choose a Username" value={username} onChange={(e) => setUsername(e.target.value)} style={styles.input} />
              <button disabled={loading} onClick={() => handleSubmit("register")} style={styles.btnPrimary}>
                {loading ? "PROCESSING..." : "JOIN THE SULASOK"}
              </button>
              <p style={styles.labelBelow}>Create an Account</p>
            </div>

            <div style={styles.formBox}>
              <h3 style={styles.boxTitle}>LOG IN</h3>
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
              <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} />
              <button disabled={loading} onClick={() => handleSubmit("login")} style={styles.btnSecondary}>
                {loading ? "PROCESSING..." : "ACCESS STREAM"}
              </button>
              <p style={styles.labelBelow}>Access Your Account</p>
            </div>
          </div>
          {message && <p style={{color: 'yellow', marginTop: '20px', fontWeight: 'bold'}}>{message}</p>}
        </div>
      ) : (
        <Dashboard />
      )}
    </div>
  );
}

const styles = {
  // ... (previous styles kept for container, header, logo, etc.)
  container: { minHeight: "100vh", background: "#000", color: "#fff", fontFamily: "Arial, sans-serif", backgroundImage: "url('/cyber-bg.jpg')", backgroundSize: "cover", position: "relative" as const },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 50px", borderBottom: "1px solid #111" },
  logo: { fontSize: "24px", color: "#00e5ff", fontWeight: "bold" },
  signInBtn: { background: "transparent", color: "#fff", border: "1px solid #00e5ff", padding: "10px 20px", borderRadius: "5px", cursor: "pointer" },
  mainContent: { display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", marginTop: "50px" },
  title: { fontSize: "48px", color: "#fff", marginBottom: "10px" },
  subtitle: { fontSize: "18px", color: "#ccc", marginBottom: "40px" },
  formContainer: { display: "flex", gap: "30px", flexWrap: "wrap" as const, justifyContent: "center" },
  formBox: { background: "rgba(0, 0, 0, 0.8)", padding: "30px", borderRadius: "10px", border: "1px solid #333", width: "300px", display: "flex", flexDirection: "column" as const, alignItems: "center" },
  boxTitle: { color: "#00e5ff", marginBottom: "20px", fontSize: "18px" },
  input: { width: "100%", padding: "12px", margin: "8px 0", background: "#111", border: "1px solid #444", color: "#fff", borderRadius: "5px" },
  btnPrimary: { width: "100%", padding: "15px", marginTop: "15px", background: "#b30000", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" },
  btnSecondary: { width: "100%", padding: "15px", marginTop: "15px", background: "#444", color: "#fff", border: "none", borderRadius: "5px", fontWeight: "bold", cursor: "pointer" },
  labelBelow: { marginTop: "20px", color: "#aaa", fontSize: "14px" },

  // DASHBOARD SPECIFIC STYLES
  dashboardContainer: { display: "flex", height: "calc(100vh - 80px)" },
  sidebar: { width: "250px", borderRight: "1px solid #222", background: "rgba(0,0,0,0.5)", padding: "20px" },
  nav: { display: "flex", flexDirection: "column" as const, gap: "15px" },
  navItem: { padding: "10px", cursor: "pointer", color: "#888", transition: "0.3s", borderLeft: "2px solid transparent" },
  navItemActive: { padding: "10px", color: "#00e5ff", borderLeft: "2px solid #00e5ff", background: "rgba(0, 229, 255, 0.1)" },
  contentArea: { flex: 1, padding: "40px", overflowY: "auto" as const },
  welcomeBar: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "30px", borderBottom: "1px solid #333", paddingBottom: "10px" },
  statusDot: { color: "#00ff88", fontSize: "12px", letterSpacing: "1px" },
  videoGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" },
  videoCard: { background: "#111", border: "1px solid #333", borderRadius: "8px", overflow: "hidden" },
  videoPlaceholder: { height: "160px", background: "#050505", display: "flex", alignItems: "center", justifyContent: "center" },
  playIcon: { fontSize: "40px", color: "rgba(0, 229, 255, 0.3)" },
  videoInfo: { padding: "15px" }
};