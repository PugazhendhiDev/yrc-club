import React, { useEffect, useState, useLayoutEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import Papa from "papaparse";
import ritLogo from "../assets/ritLogo.png";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const [isScrolled, setIsScrolled] = useState(location.pathname !== "/");
    const [isMenuClicked, setIsMenuClicked] = useState(false);
    const [pastEvents, setPastEvents] = useState({});
    const [loading, setLoading] = useState(true);
    const [isEventsDropdownOpen, setIsEventsDropdownOpen] = useState(false);

    const pastEventLink = import.meta.env.VITE_PAST_EVENTS;

    const isActive = (path) => location.pathname === path;

    // Scroll listener
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(location.pathname === "/" ? window.scrollY >= 100 ? true : false : true);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [location.pathname]);

    // Disable body scroll on menu open
    useEffect(() => {
        if (isMenuClicked) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
            setIsEventsDropdownOpen(false);
        }
    }, [isMenuClicked]);

    // Close mobile menu on resize to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuClicked(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Load past events (from CSV)
    useEffect(() => {
        const cached = sessionStorage.getItem("past_events");
        if (cached) {
            setPastEvents(JSON.parse(cached));
            setLoading(false);
        } else {
            fetch(pastEventLink)
                .then((res) => res.text())
                .then((csv) => {
                    Papa.parse(csv, {
                        header: true,
                        skipEmptyLines: true,
                        complete: ({ data }) => {
                            const grouped = {};
                            data.forEach((e) => {
                                if (!grouped[e.Year]) grouped[e.Year] = [];
                                grouped[e.Year].push(e);
                            });

                            Object.keys(grouped).forEach((year) =>
                                grouped[year].reverse()
                            );

                            const sortedYears = Object.keys(grouped).sort((a, b) =>
                                b.localeCompare(a)
                            );

                            const sortedGrouped = {};
                            sortedYears.forEach((year) => {
                                sortedGrouped[year] = grouped[year];
                            });

                            setPastEvents(sortedGrouped);
                            sessionStorage.setItem(
                                "past_events",
                                JSON.stringify(sortedGrouped)
                            );
                            setLoading(false);
                        },
                        error: (err) => {
                            console.error("CSV parse error", err);
                            setLoading(false);
                        },
                    });
                })
                .catch((err) => {
                    console.error("Fetch error", err);
                    setLoading(false);
                });
        }
    }, []);

    const handleScrollLink = (e, id) => {
        e.preventDefault();
        if (location.pathname !== "/") {
            sessionStorage.setItem("scrollToId", id);
            navigate("/");
        } else {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }
        setIsMenuClicked(false);
    };

    return (
        <>
            <nav className="nav">
                <div className={isScrolled ? "nav-content nav-content-bg" : "nav-content"}>
                    <div className="nav-brand">
                        <a className="nav-brand-text" href="/">
                            <img src={ritLogo} alt="Logo" />
                        </a>
                    </div>

                    <div className="nav-links">
                        <a onClick={(e) => handleScrollLink(e, "home")}>Home</a>
                        <a onClick={(e) => handleScrollLink(e, "about")}>About</a>
                        <Link to="/our-team" className={isActive("/our-team") ? "active" : ""}>Our Team</Link>

                        <div className="dropdown">
                            <span className={`dropdown-toggle ${location.pathname.startsWith("/events") ? "active" : ""}`}>
                                Events
                            </span>
                            <ul className="dropdown-menu">
                                {loading ? (
                                    <li><span>Loading...</span></li>
                                ) : Object.keys(pastEvents).length > 0 ? (
                                    Object.keys(pastEvents).map((year) => (
                                        <li key={year}>
                                            <Link
                                                to={`/events/${year}`}
                                                onClick={() => setIsMenuClicked(false)}
                                            >
                                                {year}
                                            </Link>
                                        </li>
                                    ))
                                ) : (
                                    <li><span>No Events</span></li>
                                )}
                            </ul>
                        </div>

                        <a onClick={(e) => handleScrollLink(e, "donor")}>Become a Donor</a>
                        <a onClick={(e) => handleScrollLink(e, "contact")}>Contact</a>
                    </div>

                    {!isMenuClicked ? (
                        <Menu className="menu-btn" color="white" onClick={() => setIsMenuClicked(true)} />
                    ) : (
                        <X className="menu-btn" color="white" onClick={() => setIsMenuClicked(false)} />
                    )}
                </div>
            </nav>

            {isMenuClicked && (
                <div id="nav-mobile" className="nav-links-mobile-wrapper">
                    <div className="nav-links-mobile">
                        <a onClick={(e) => handleScrollLink(e, "home")}>Home</a>
                        <a onClick={(e) => handleScrollLink(e, "about")}>About</a>
                        <Link to="/our-team" onClick={() => setIsMenuClicked(false)}>Our Team</Link>

                        <div className="dropdown-mobile">
                            <span
                                className="dropdown-toggle-mobile"
                                onClick={() => setIsEventsDropdownOpen((prev) => !prev)}
                            >
                                Events
                            </span>
                            {isEventsDropdownOpen && (
                                <ul className="dropdown-menu-mobile">
                                    {loading ? (
                                        <li><span>Loading...</span></li>
                                    ) : Object.keys(pastEvents).length > 0 ? (
                                        Object.keys(pastEvents).map((year) => (
                                            <li key={year}>
                                                <Link
                                                    to={`/events/${year}`}
                                                    onClick={() => {
                                                        setIsMenuClicked(false);
                                                        setIsEventsDropdownOpen(false);
                                                    }}
                                                >
                                                    {year}
                                                </Link>
                                            </li>
                                        ))
                                    ) : (
                                        <li><span>No Events</span></li>
                                    )}
                                </ul>
                            )}
                        </div>

                        <a onClick={(e) => handleScrollLink(e, "donor")}>Become a Donor</a>
                        <a onClick={(e) => handleScrollLink(e, "contact")}>Contact</a>
                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;
