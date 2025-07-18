import React, { useState, useEffect, useRef } from "react";
import {
  XCircleIcon
} from "lucide-react";
import Papa from "papaparse";
import Select from "react-dropdown-select";
import { extractColors } from "extract-colors";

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
      document.body.style.overflow = "hidden";
      async function handleExtractColor() {
        try {
          const colors = await extractColors(pastEvents[selectedOption][popup.event].Image_link);
          const maxAreaColor = colors.reduce((max, curr) => curr.area > max.area ? curr : max, colors[0]);
          if (popupCardRef.current) {
            popupCardRef.current.style.backgroundColor = maxAreaColor.hex;
          }
        } catch (error) {
          console.error(error);
        }
      }

      handleExtractColor();
    } else {
      document.body.style.overflow = "";
      document.body.style.backgroundColor = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [popup.isEnabled]);

  return (
    <>
      <section id="events" className="events">
        <div className="container">
          <h2 className="section-title">Our Events</h2>
          <div className="past-events">
            <div className="wrapper">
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
                      <div key={index} className="past-event-card" onClick={() => triggerPopup({ isEnabled: true, event: index })}>
                        <div className="past-event-header">
                          <img className="event-image" src={event.Image_link} />
                          <div className="event-card-details">
                            <h4 className="event-title">{event.Title.length < 50 ? event.Title : event.Title.slice(0, 50) + "..."}</h4>
                            <p className="event-date">{event.Date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {popup.isEnabled && <div className="popup" onClick={() => triggerPopup({ isEnabled: false, event: null })}>
        <div className="popup-close" onClick={() => triggerPopup({ isEnabled: false, event: null })}><XCircleIcon size={40} /></div>
        <div className="popup-card" ref={popupCardRef} onClick={(e) => e.stopPropagation()}>
          <img className="popup-image" src={pastEvents[selectedOption][popup.event].Image_link} />
          <div className="popup-card-details">
            <h4 className="event-title title">{pastEvents[selectedOption][popup.event].Title}</h4>
            <p className="event-date">{pastEvents[selectedOption][popup.event].Date}</p>
            <p className="event-description">
              {pastEvents[selectedOption][popup.event].Description}
            </p>
            {pastEvents[selectedOption][popup.event].Impact && (
              <div className="impact-badge">{pastEvents[selectedOption][popup.event].Impact}</div>
            )}
          </div>
        </div>
      </div>}
    </>
  );
}

export default EventsPage;
