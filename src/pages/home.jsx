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
  AlertCircle,
  Instagram,
  Menu,
  X
} from "lucide-react";
import Papa from "papaparse";
import Select from "react-dropdown-select";
import { ToastContainer, toast } from 'react-toastify';
import { HashLoader } from "react-spinners";
import bgImage from "../assets/bgImage.avif";
import ritLogo from "../assets/ritLogo.png";
import { Link } from "react-router";

function HomePage() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [coreMembers, setCoreMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuClicked, setIsMenuClicked] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    regno: "",
    dept: "",
    year: "",
    bloodGroup: "",
    age: "",
    weight: "",
    lastDonatedDate: "",
    address: "",
    hasDonatedBefore: false,
  });

  const [isSubmit, setIsSubmit] = useState(false);

  const yearOptions = [
    { id: "I", name: "I" },
    { id: "II", name: "II" },
    { id: "III", name: "III" },
    { id: "IV", name: "IV" },
  ];

  const bloodGroupOptions = [
    { id: "A+", name: "A+" },
    { id: "A-", name: "A-" },
    { id: "B+", name: "B+" },
    { id: "B-", name: "B-" },
    { id: "AB+", name: "AB+" },
    { id: "AB-", name: "AB-" },
    { id: "O+", name: "O+" },
    { id: "O-", name: "O-" },
  ];

  const upcomingEventLink = import.meta.env.VITE_UPCOMING_EVENTS;

  const coreMembersList = import.meta.env.VITE_CORE_MEMBERS_LIST;

  useEffect(() => {
    if (sessionStorage.getItem("upcoming_events")) {
      const data = sessionStorage.getItem("upcoming_events");
      setUpcomingEvents(JSON.parse(data));
    }
    else {
      fetch(upcomingEventLink)
        .then((response) => response.text())
        .then((csvText) => {
          Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              const reversedEvents = results.data.reverse();
              setUpcomingEvents(reversedEvents);
              sessionStorage.setItem("upcoming_events", JSON.stringify(reversedEvents));
            },
            error: (err) => {
              console.error("Error parsing CSV", err);
            },
          });
        })
        .catch((error) => {
          console.error("Error fetching CSV", error);
        });
    }
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem("core_members")) {
      const data = sessionStorage.getItem("core_members");
      setCoreMembers(JSON.parse(data));
      setLoading(false);
    }
    else {
      fetch(coreMembersList)
        .then((response) => response.text())
        .then((csvText) => {
          Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              setCoreMembers(results.data);
              sessionStorage.setItem("core_members", JSON.stringify(results.data));
              setLoading(false);
            },
            error: (err) => {
              console.error("Error parsing CSV", err);
            },
          });
        })
        .catch((error) => {
          console.error("Error fetching CSV", error);
        });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (parseInt(formData.age) < 18) {
      toast.error("You must be at least 18 years old to register.");
      return;
    }

    if (formData.phone.length !== 10 || !/^\d{10}$/.test(formData.phone)) {
      toast.error("Phone number must be exactly 10 digits.");
      return;
    }

    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!formData.year) {
      toast.error("Please select your year.");
      return;
    }

    if (!formData.bloodGroup) {
      toast.error("Please select your blood group.");
      return;
    }

    if (formData.hasDonatedBefore && !formData.lastDonatedDate) {
      toast.error("Please provide your last donated date.");
      return;
    }

    try {
      setIsSubmit(true);
      const formBody = new URLSearchParams(formData).toString();

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbyDMz4ekki4ENiJkJblfngjFZiIsNnWbe11ucnKJkoffvaaTKvhK-lzi39xoqgRSagXKg/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formBody,
        }
      );

      if (response.ok) {
        toast.success("Registration submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          regno: "",
          dept: "",
          year: "",
          bloodGroup: "",
          age: "",
          weight: "",
          lastDonatedDate: "",
          address: "",
          hasDonatedBefore: false,
        });
        setIsSubmit(false);
      } else {
        toast.error("Failed to submit. Please try again later.");
        setIsSubmit(false);
      }
    } catch (error) {
      toast.error("Error submitting form:", error);
      setIsSubmit(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuClicked) {
      document.body.style.overflow = "hidden";
    }
    else {
      document.body.style.overflow = "auto";
    }
  }, [isMenuClicked]);

  return (
    <div>
      <ToastContainer />

      <nav className="nav">
        <div className={isScrolled ? "nav-content nav-content-bg" : "nav-content"}>
          <div className="nav-brand">
            <a className="nav-brand-text" href="/">
              <img src={ritLogo} />
            </a>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <Link to="/events">Events</Link>
            <a href="#donor">Become a Donor</a>
            <a href="#contact">Contact</a>
          </div>
          {!isMenuClicked ?
            <Menu className="menu-btn" color="white" onClick={() => setIsMenuClicked(true)} /> :
            <X className="menu-btn" color="white" onClick={() => setIsMenuClicked(false)} />}
        </div>
      </nav>
      {isMenuClicked && (<div className="nav-links-mobile-wrapper">
        <div className="nav-links-mobile">
          <a href="#about" onClick={() => setIsMenuClicked(false)}>About</a>
          <Link to="/events" onClick={() => setIsMenuClicked(false)}>Events</Link>
          <a href="#donor" onClick={() => setIsMenuClicked(false)}>Become a Donor</a>
          <a href="#contact" onClick={() => setIsMenuClicked(false)}>Contact</a>
        </div>
      </div>)}

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-image">
          <img src={bgImage} alt="Volunteers helping" />
          <div className="hero-overlay"></div>
        </div>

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

      <div className="event-button-wrapper">
        <Link className="event-button" to="/events">
          Our events <ArrowRight size={20} style={{ marginLeft: "0.5rem" }} />
        </Link>
      </div>

      {/* Events Section */}
      {
        upcomingEvents.length > 0 && (
          <section id="events" className="events">
            <div className="container">
              <h2 className="section-title">Upcoming Events</h2>

              {/* Upcoming Events */}
              <div className="upcoming-events">
                <div className="event-list">
                  {upcomingEvents.map((event, index) => (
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
                  ))}
                </div>
              </div>
            </div>
          </section>
        )
      }

      {/* Blood Donor Registration */}
      <section id="donor" className="donor-section">
        <div className="container">
          <div className="donor-form-container">
            <div className="donor-header">
              <h2 className="section-title">Become a Blood Donor</h2>
            </div>
            <form className="donor-form" onSubmit={handleSubmit}>
              <label>Name</label>
              <input className="input" type="text" name="name" placeholder="Enter your name" value={formData.name} required onChange={handleChange} />

              <label>Email</label>
              <input className="input" type="email" name="email" placeholder="Enter your email" value={formData.email} required onChange={handleChange} />

              <label>Phone Number</label>
              <input className="input" type="tel" name="phone" placeholder="Enter your phone number" value={formData.phone} required onChange={handleChange} />

              <label>Register Number</label>
              <input className="input" type="text" name="regno" placeholder="Enter your register number" value={formData.regno} required onChange={handleChange} />

              <label>Department</label>
              <input className="input" type="text" name="dept" placeholder="Enter your department" value={formData.dept} required onChange={handleChange} />

              <label>Year</label>
              <Select
                style={{
                  padding: "5px",
                  borderRadius: "10px",
                  border: "2px solid #fee2e2"
                }}
                options={yearOptions}
                labelField="name"
                valueField="id"
                values={formData.year ? [{ id: formData.year, name: formData.year }] : []}
                placeholder="Select your year"
                onChange={(values) => {
                  setFormData({ ...formData, year: values[0]?.id || "" });
                }}
              />

              <label>Blood Group</label>
              <Select
                style={{
                  padding: "5px",
                  borderRadius: "10px",
                  border: "2px solid #fee2e2"
                }}
                options={bloodGroupOptions}
                labelField="name"
                valueField="id"
                values={formData.bloodGroup ? [{ id: formData.bloodGroup, name: formData.bloodGroup }] : []}
                placeholder="Select your blood group"
                onChange={(values) => {
                  setFormData({ ...formData, bloodGroup: values[0]?.id || "" });
                }}
              />

              <label>Age</label>
              <input className="input" type="number" name="age" placeholder="Enter your age" value={formData.age} required onChange={handleChange} />

              <label>Weight (kg)</label>
              <input className="input" type="number" name="weight" placeholder="Enter your weight" value={formData.weight} required onChange={handleChange} />

              <label>
                <input type="checkbox" name="hasDonatedBefore" checked={formData.hasDonatedBefore} onChange={handleChange} />
                Have you donated blood before?
              </label>

              {formData.hasDonatedBefore && (
                <>
                  <label>Last Donated Date</label>
                  <input className="input" type="date" name="lastDonatedDate" value={formData.lastDonatedDate} max={new Date().toISOString().split("T")[0]} required onChange={handleChange} />
                </>
              )}

              <label>Address</label>
              <input className="input" type="text" name="address" placeholder="Enter your address" value={formData.address} required onChange={handleChange} />

              <button className={isSubmit ? "submit-button disabled" : "submit-button"} type="submit" disabled={isSubmit}>{isSubmit ? <HashLoader size={15} color="#fff" /> : "Submit Registration"}</button>
            </form>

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
            <>
              <h2 className="section-title">Welcome to the Youth Red Cross Club (YRC)</h2>
              <p>The Youth Red Cross is a voluntary humanitarian organization dedicated to fostering health, safety, service, and social responsibility among youth. Rooted in the core principles of the Red Cross—humanity, impartiality, neutrality, independence, voluntary service, unity, and universality—our club empowers students to lead with empathy, serve their communities, and respond effectively in times of need.</p>
              <p>At our institution, the YRC serves as a welfare-driven club that nurtures leadership, compassion, and awareness among students through a variety of educational, social, and wellness-based initiatives. Through hands-on experiences, workshops, and outreach programs, we build a culture of care and civic responsibility.</p>
              <h2>What We Do:</h2>
              <ul>
                <li>Promote health and hygiene awareness</li>
                <li>Organize emergency and disaster preparedness training</li>
                <li>Foster leadership and team-building skills</li>
                <li>Serve the community through service-oriented programs</li>
                <li>Encourage youth participation in social causes</li>
              </ul>
              <h1 className="section-title">Our Team</h1>
              <div className="members-container">
                {
                  coreMembers.map((value, index) => (
                    <div key={index} className="members-card">
                      <div className="members-details-wrapper">
                        <img className="members-image" src={value.Photo} />
                        <div className="members-details">
                          <h4 className="members-name">{value.Name}</h4>
                          <p className="members-info">{value.Position}</p>
                          <p className="members-info">{value.Year} {value.Department}</p>
                        </div>
                      </div>
                    </div>
                  ))
                }
              </div>
            </>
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
                <p className="contact-value"><a style={{ color: "#fff" }} className="link" href="tel:+91 (044) 2751 2751">+91 (044) 2751 2751</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div>
                <div className="contact-flex">
                  <Mail size={24} className="contact-icon" />
                  <h3 className="contact-label">Email</h3>
                </div>
                <p className="contact-value"><a style={{ color: "#fff" }} className="link" href="mailto:yrc@ritchennai.edu.in">yrc@ritchennai.edu.in</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div>
                <div className="contact-flex">
                  <MapPin size={24} className="contact-icon" />
                  <h3 className="contact-label">Location</h3>
                </div>
                <p className="contact-value"><a style={{ color: "#fff" }} className="link" href="https://maps.app.goo.gl/sfBsN9gSusexSmsZ8">RIT Campus, Chennai</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div>
                <div className="contact-flex">
                  <Instagram size={24} className="contact-icon" />
                  <h3 className="contact-label">Instagram</h3>
                </div>
                <p className="contact-value"><a style={{ color: "#fff" }} className="link" href="https://www.instagram.com/rit._.yrc/">Instagram/rit._.yrc</a></p>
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
    </div >
  );
}

export default HomePage;
