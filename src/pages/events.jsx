import React, { useState, useEffect } from "react";
import Papa from "papaparse";

function EventsPage() {
  const [pastEvents, setPastEvents] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState("");

  const pastEventLink = import.meta.env.VITE_PAST_EVENTS;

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
            console.log(sortedGroupedEvents);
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

  const handleChange = (e) => {
    setSelectedOption(e.target.value);
  };

  return (
    <section id="events" className="events">
      <div className="container">
        <h2 className="section-title">Our Events</h2>
        <div className="past-events">
          <div className="wrapper">
            <label>Select an academic year: </label>
            <select
              value={selectedOption}
              onChange={handleChange}
              className="dropdown"
            >
              <option value="">-- Select --</option>
              {Object.entries(pastEvents).map(([year, events]) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          {selectedOption && (
            <>
              <div className="academic-year">
                <h4 className="year-title">{selectedOption}</h4>
                <div className="past-event-list">
                  {pastEvents[selectedOption].map((event, index) => (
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
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default EventsPage;
