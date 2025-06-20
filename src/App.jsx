import React, { useState, useEffect } from "react";
import {
  Heart,
  Users,
  Calendar,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Heart as HeartIcon,
  Droplets,
  AlertCircle,
} from "lucide-react";
import Papa from "papaparse";
import bgImage from "./assets/bgImage.avif";
import ritLogo from "./assets/ritLogo.png";

function App() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState({});
  const [coreMembers, setCoreMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const upcomingEventLink = import.meta.env.VITE_UPCOMING_EVENTS;

  const pastEventLink = import.meta.env.VITE_PAST_EVENTS;

  const coreMembersList = import.meta.env.VITE_CORE_MEMBERS_LIST;

  useEffect(() => {
    fetch(upcomingEventLink)
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const reversedEvents = results.data.reverse();
            setUpcomingEvents(reversedEvents);
          },
          error: (err) => {
            console.error("Error parsing CSV", err);
          },
        });
      })
      .catch((error) => {
        console.error("Error fetching CSV", error);
      });
  }, []);

  useEffect(() => {
    fetch(pastEventLink)
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const eventsData = results.data;

            const groupedEvents = {};
            eventsData.forEach((event) => {
              if (!groupedEvents[event.Year]) {
                groupedEvents[event.Year] = [];
              }
              groupedEvents[event.Year].push(event);
            });

            Object.keys(groupedEvents).forEach((year) => {
              groupedEvents[year].reverse();
            });

            const sortedYears = Object.keys(groupedEvents).sort((a, b) =>
              b.localeCompare(a)
            );
            const sortedGroupedEvents = {};
            sortedYears.forEach((year) => {
              sortedGroupedEvents[year] = groupedEvents[year];
            });

            setPastEvents(sortedGroupedEvents);
            setLoading(false);
          },
          error: (err) => {
            console.error("Error parsing CSV", err);
            setLoading(false);
          },
        });
      })
      .catch((error) => {
        console.error("Error fetching CSV", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch(coreMembersList)
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            setCoreMembers(results.data);
          },
          error: (err) => {
            console.error("Error parsing CSV", err);
          },
        });
      })
      .catch((error) => {
        console.error("Error fetching CSV", error);
      });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-image">
          <img src={bgImage} alt="Volunteers helping" />
          <div className="hero-overlay"></div>
        </div>

        <nav className="nav">
          <div className="container">
            <div className="nav-content">
              <div className="nav-brand">
                <div className="nav-brand-text">
                  <img src={ritLogo} />
                </div>
              </div>
              <div className="nav-links">
                <a href="#about">About</a>
                <a href="#events">Events</a>
                <a href="#donor">Become a Donor</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
          </div>
        </nav>

        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Making a Difference Through Compassion
            </h1>
            <p className="hero-description">
              Join us in our mission to serve humanity and create positive
              change in our community through the Youth Red Cross movement at
              RIT.
            </p>
            <button
              className="hero-button"
              onClick={() => {
                const donorSection = document.getElementById("donor");
                if (donorSection) {
                  donorSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Become a Donor{" "}
              <ArrowRight size={20} style={{ marginLeft: "0.5rem" }} />
            </button>
          </div>
        </div>
      </header>

      {/* Upcoming Events Alert */}
      <section className="alert">
        <div className="container">
          <div className="alert-content">
            <AlertCircle size={24} />
            <div>
              <span className="alert-title">Upcoming Event: </span>
              {upcomingEvents.length > 0 ? (
                <span className="alert-message">{upcomingEvents[0].Title}</span>
              ) : (
                <span className="alert-message">No Upcoming Event</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <Users size={48} className="stat-icon" />
              <div className="stat-number">500+</div>
              <div className="stat-label">Active Members</div>
            </div>
            <div className="stat-item">
              <Calendar size={48} className="stat-icon" />
              <div className="stat-number">50+</div>
              <div className="stat-label">Annual Events</div>
            </div>
            <div className="stat-item">
              <HeartIcon size={48} className="stat-icon" />
              <div className="stat-number">1000+</div>
              <div className="stat-label">Lives Impacted</div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <div className="container">
          <h2 className="section-title">Our Events</h2>

          {/* Upcoming Events */}
          <div className="upcoming-events">
            <h3 className="events-title">Upcoming Events</h3>
            <div className="event-list">
              {loading ? (
                <p>Loading events...</p>
              ) : upcomingEvents.length > 0 ? (
                upcomingEvents.map((event, index) => (
                  <div key={index} className="event-card">
                    <div className="event-header">
                      <Calendar size={24} className="event-icon" />
                      <div className="event-info">
                        <h4>{event.Title}</h4>
                        <p className="event-date">{event.Date}</p>
                        <p className="event-description">{event.Description}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No Upcoming Events</p>
              )}
            </div>
          </div>

          {/* Past Events */}
          <div className="past-events">
            <h3 className="events-title">Past Events</h3>
            {loading ? (
              <p>Loading events...</p>
            ) : Object.keys(pastEvents).length > 0 ? (
              Object.entries(pastEvents).map(([year, events]) => (
                <div key={year} className="academic-year">
                  <h4 className="year-title">{year}</h4>
                  <div className="past-event-list">
                    {events.map((event, index) => (
                      <div key={index} className="past-event-card">
                        <div className="past-event-header">
                          <div>
                            <h4 className="event-title">{event.Title}</h4>
                            <p className="event-date">{event.Date}</p>
                            <p className="event-description">
                              {event.Description}
                            </p>
                            {event.Impact && (
                              <div className="impact-badge">{event.Impact}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p>No Past Events</p>
            )}
          </div>
        </div>
      </section>

      {/* Blood Donor Registration */}
      <section id="donor" className="donor-section">
        <div className="container">
          <div className="donor-form-container">
            <div className="donor-header">
              <Droplets size={32} className="donor-icon" />
              <h2 className="section-title">Become a Blood Donor</h2>
            </div>
            <div className="donor-form">
              <iframe
                className="donor-form-iframe"
                src={import.meta.env.VITE_DONOR_FORM}
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            coreMembers.map((event, index) => (
              <div key={index} className="event-card">
                <div className="event-header">
                  <Calendar size={24} className="event-icon" />
                  <div className="event-info">
                    <h4>{event.Name}</h4>
                    <p className="event-date">{event.Position}</p>
                    <p className="event-description">{event.Department}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get in Touch</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <div>
                <div className="contact-flex">
                  <Phone size={24} className="contact-icon" />
                  <h3 className="contact-label">Phone</h3>
                </div>
                <p className="contact-value">+91 (044) 2751 2751</p>
              </div>
            </div>
            <div className="contact-item">
              <div>
                <div className="contact-flex">
                  <Mail size={24} className="contact-icon" />
                  <h3 className="contact-label">Email</h3>
                </div>
                <p className="contact-value">yrc@ritchennai.edu.in</p>
              </div>
            </div>
            <div className="contact-item">
              <div>
                <div className="contact-flex">
                  <MapPin size={24} className="contact-icon" />
                  <h3 className="contact-label">Location</h3>
                </div>
                <p className="contact-value">RIT Campus, Chennai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-brand">
            <Heart size={24} />
            <div className="footer-brand-text">
              <span className="footer-brand-title">YRC Club </span>
              <span className="footer-brand-subtitle">
                Rajalakshmi Institute of Technology
              </span>
            </div>
          </div>
          <p className="footer-copyright">
            © {new Date().getFullYear()} YRC Club - RIT. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
