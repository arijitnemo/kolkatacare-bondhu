import { useState } from "react";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="portal-wrapper">
      {/* Top Navigation Bar with Clear Login & Register Links */}
      <header className="navbar">
        <div className="brand" onClick={() => setActivePage("home")}>
          <span className="brand-icon">🩺</span>
          <div>
            <h1>KolkataCare-Bondhu</h1>
            <p className="tagline">Compassionate Local Health Service Network</p>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className="nav-link"
            onClick={() => setActivePage("home")}
          >
            Home
          </button>
          <button
            className="btn-outline"
            onClick={() => setActivePage("login")}
          >
            Health Worker Login
          </button>
          <button
            className="btn-primary"
            onClick={() => setActivePage("register")}
          >
            Register as Volunteer Nurse
          </button>
        </nav>
      </header>

      {/* Main Content */}
      {activePage === "home" && (
        <main>
          {/* Hero Section */}
          <section className="hero">
            <div className="hero-text">
              <span className="badge">Serving Neighborhoods Across Kolkata</span>
              <h2>When Every Minute Matters for Our Elders</h2>
              <p>
                Many elderly residents in Kolkata live alone and face sudden
                health emergencies—from breathing distress to post-surgery care.
                Join <strong>KolkataCare-Bondhu</strong> to offer timely,
                life-saving nursing support in your local para.
              </p>

              <div className="hero-actions">
                <button
                  className="btn-primary btn-large"
                  onClick={() => setActivePage("register")}
                >
                  Register as a Volunteer Doctor
                </button>
                <button
                  className="btn-outline btn-large"
                  onClick={() => setActivePage("login")}
                >
                  Already Registered? Login
                </button>
              </div>
            </div>

            <div className="hero-image-card">
              <img
                src="/images/elder_hero.png"
                alt="Volunteer nurse comforting and checking vitals of an elderly patient at home in Kolkata"
              />
              <div className="image-caption">
                Rapid local response within your GPS neighborhood radius
              </div>
            </div>
          </section>

          {/* Heart-Touching Elderly Emergency Assistance Gallery */}
          <section className="stories-section">
            <h3>Real Moments Where Your Care Saves Lives</h3>
            <p className="section-subtitle">
              Your weekly availability helps bridge the critical gap before an
              ambulance arrives or during urgent home recovery.
            </p>

            <div className="story-grid">
              <article className="story-card">
                <img
                  src="/images/elder-emergency-1.jpg"
                  alt="Elderly person experiencing sudden blood pressure drop needing immediate nursing check"
                />
                <div className="story-body">
                  <h4>Sudden Vitals &amp; Oxygen Support</h4>
                  <p>
                    Immediate stabilization for seniors experiencing sudden
                    blood pressure spikes, dizziness, or breathing trouble.
                  </p>
                </div>
              </article>

              <article className="story-card">
                <img
                  src="/images/elder-emergency-2.jpg"
                  alt="Senior citizen living alone needing urgent post-operative dressing and medication"
                />
                <div className="story-body">
                  <h4>Seniors Living Alone</h4>
                  <p>
                    Compassionate wound dressing, IV/injection care, and
                    emergency triage for elders without family nearby.
                  </p>
                </div>
              </article>

              <article className="story-card">
                <img
                  src="/images/elder-emergency-3.jpg"
                  alt="Elderly resident receiving urgent medical care during late hours"
                />
                <div className="story-body">
                  <h4>Neighborhood Para Coverage</h4>
                  <p>
                    GPS-matched alerts connect nearby nurses in Salt Lake,
                    Gariahat, Behala, and North Kolkata within minutes.
                  </p>
                </div>
              </article>
            </div>
          </section>
        </main>
      )}

      {activePage === "login" && (
        <section className="placeholder-view">
          <h2>Nurse Login</h2>
          <p>Login form will go here.</p>
          <button className="btn-outline" onClick={() => setActivePage("home")}>
            ← Back to Home
          </button>
        </section>
      )}

      {activePage === "register" && (
        <section className="placeholder-view">
          <h2>Volunteer Nurse Registration &amp; Weekly Roster</h2>
          <p>GPS location capture and registration form will go here.</p>
          <button className="btn-outline" onClick={() => setActivePage("home")}>
            ← Back to Home
          </button>
        </section>
      )}
    </div>
  );
}