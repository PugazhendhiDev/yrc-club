import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router";
import Papa from "papaparse";
import { extractColors } from "extract-colors";
import { ArrowRight } from "lucide-react";

function EventsPage() {
  const { year } = useParams();
  const [pastEvents, setPastEvents] = useState({});
  const [loading, setLoading] = useState(true);
  const [popup, triggerPopup] = useState({ isEnabled: false, event: null });
  const popupCardRef = useRef(null);

  const pastEventLink = import.meta.env.VITE_PAST_EVENTS;

  useEffect(() => {
    if (sessionStorage.getItem("past_events")) {
      const data = sessionStorage.getItem("past_events");
      setPastEvents(JSON.parse(data));
      setLoading(false);
    } else {
      fetch(pastEventLink)
        .then((response) => response.text())
        .then((csvText) => {
          Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              const groupedEvents = {};
              results.data.forEach((event) => {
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
              const sortedGrouped = {};
              sortedYears.forEach((y) => (sortedGrouped[y] = groupedEvents[y]));

              setPastEvents(sortedGrouped);
              sessionStorage.setItem("past_events", JSON.stringify(sortedGrouped));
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
    }
  }, []);

  useEffect(() => {
    if (popup.isEnabled) {
      async function handleExtractColor() {
        try {
          const img = pastEvents[year][popup.event]?.Image_Link;
          const colors = await extractColors(img);
          const maxColor = colors.reduce(
            (max, curr) => (curr.area > max.area ? curr : max),
            colors[0]
          );
          if (popupCardRef.current) {
            popupCardRef.current.style.backgroundColor = maxColor.hex;
          }
        } catch (error) {
          console.error(error);
        }
      }
      handleExtractColor();
    }
  }, [popup.isEnabled]);

  return (
    <section id="events" className="events">
      <div className="container">
        <h2 className="section-title">Our Events</h2>
        <div className="past-events">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              <h4 className="year-title">{year}</h4>
              <div className="past-event-list">
                {pastEvents[year]?.map((event, index) => (
                  <div
                    key={index}
                    className="past-event-card"
                    onClick={() =>
                      triggerPopup({
                        isEnabled: popup.event === index ? !popup.isEnabled : true,
                        event: index,
                      })
                    }
                  >
                    {popup.isEnabled && popup.event === index ? (
                      <div className="past-event-header">
                        <div className="event-card-details">
                          <div className="popup-card-details" ref={popupCardRef}>
                            <h4 className="event-title title">{event.Title}</h4>
                            <p className="event-date">{event.Date}</p>
                            <p className="event-description">{event.Description}</p>
                            {event.Pdf_Link && (
                              <a
                                className="button"
                                href={event.Pdf_Link}
                                onClick={(e) => e.stopPropagation()}
                              >
                                View PDF <ArrowRight size={20} style={{ marginLeft: "0.5rem" }} />
                              </a>
                            )}
                            {event.Impact && (
                              <div className="impact-badge">{event.Impact}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="past-event-header">
                        <img className="event-image" src={event.Image_Link} alt="Event" />
                        <div className="event-card-details">
                          <h4 className="event-title">
                            {event.Title.length < 30
                              ? event.Title
                              : event.Title.slice(0, 30) + "..."}
                          </h4>
                          <p className="event-date">{event.Date}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default EventsPage;
