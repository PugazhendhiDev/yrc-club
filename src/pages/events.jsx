import React, { useState, useEffect, useRef } from "react";
import Papa from "papaparse";
import Select from "react-dropdown-select";
import { extractColors } from "extract-colors";
import { ArrowRight } from "lucide-react";

function EventsPage() {
  const [pastYear, setPastYear] = useState([]);
  const [pastEvents, setPastEvents] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState("");
  const [popup, triggerPopup] = useState({
    isEnabled: false,
    event: null
  });
  const popupCardRef = useRef(null);

  const pastEventLink = import.meta.env.VITE_PAST_EVENTS;

  useEffect(() => {
    if (sessionStorage.getItem("past_events")) {
      const data = sessionStorage.getItem("past_events");
      setPastEvents(JSON.parse(data));
    }
    else {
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
              sessionStorage.setItem("past_events", JSON.stringify(sortedGroupedEvents));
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
    const years = Object.keys(pastEvents).sort((a, b) => b.localeCompare(a));
    const formattedYears = years.map((year) => ({
      id: year,
      name: year
    }));
    setPastYear(formattedYears);
  }, [pastEvents]);


  const handleSelectChange = (values) => {
    if (values.length > 0) {
      setSelectedOption(values[0].id);
    } else {
      setSelectedOption("");
    }
  };

  useEffect(() => {
    if (popup.isEnabled) {
      async function handleExtractColor() {
        try {
          const colors = await extractColors(pastEvents[selectedOption][popup.event].Image_Link);
          const maxAreaColor = colors.reduce((max, curr) => curr.area > max.area ? curr : max, colors[0]);
          if (popupCardRef.current) {
            popupCardRef.current.style.backgroundColor = maxAreaColor.hex;
          }
        } catch (error) {
          console.error(error);
        }
      }

      handleExtractColor();
    }
  }, [popup.isEnabled]);

  return (
    <>
      <section id="events" className="events">
        <div className="container">
          <h2 className="section-title">Our Events</h2>
          <div className="past-events">
            <div className="wrapper event-selector">
              <label>Select an academic year: </label>
              <Select
                style={{ width: "250px" }}
                options={pastYear}
                labelField="name"
                valueField="id"
                onChange={handleSelectChange}
                values={selectedOption ? [{ id: selectedOption, name: selectedOption }] : []}
              />
            </div>

            {selectedOption && (
              <>
                <div className="academic-year">
                  <h4 className="year-title">{selectedOption}</h4>
                  <div className="past-event-list">
                    {pastEvents[selectedOption].map((event, index) => (
                      <div key={index} className="past-event-card" onClick={() => triggerPopup({ isEnabled: popup.event == index ? !popup.isEnabled : true, event: index })}>
                        {popup.isEnabled && popup.event == index ? (
                          <div className="past-event-header">
                            <div className="event-card-details">
                              <div className="popup-card-details">
                                <h4 className="event-title title">{event.Title}</h4>
                                <p className="event-date">{event.Date}</p>
                                <p className="event-description">
                                  {event.Description}
                                </p>
                                {event.Pdf_Link && (<a className="button" href={event.Pdf_Link} onClick={(e) => e.stopPropagation()}>
                                  View PDF{" "}
                                  <ArrowRight size={20} style={{ marginLeft: "0.5rem" }} />
                                </a>)}
                                {event.Impact && (
                                  <div className="impact-badge">{event.Impact}</div>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="past-event-header">
                            <img className="event-image" src={event.Image_Link} />
                            <div className="event-card-details">
                              <h4 className="event-title">{event.Title.length < 30 ? event.Title : event.Title.slice(0, 30) + "..."}</h4>
                              <p className="event-date">{event.Date}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default EventsPage;
