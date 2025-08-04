import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import Select from "react-dropdown-select";
import { HashLoader } from "react-spinners";
import { ArrowRight } from "lucide-react";

function Events() {
    const [pastYear, setPastYear] = useState([]);
    const [pastEvents, setPastEvents] = useState({});
    const [loading, setLoading] = useState(true);
    const [selectedOption, setSelectedOption] = useState("");
    const [popup, triggerPopup] = useState({ isEnabled: false, event: null });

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
                            const eventsData = results.data;
                            const groupedEvents = {};

                            eventsData.forEach((event) => {
                                if (!groupedEvents[event.Year]) groupedEvents[event.Year] = [];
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
        const formattedYears = years.map((year) => ({ id: year, name: year }));
        setPastYear(formattedYears);
    }, [pastEvents]);

    const handleSelectChange = (values) => {
        if (values.length > 0) {
            setSelectedOption(values[0].id);
            triggerPopup({ isEnabled: false, event: null });
            window.scrollTo(0, 0);
        } else {
            setSelectedOption("");
        }
    };

    return (
        <div className='flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-10 px-4 md:px-10'>
            <div className="flex gap-10 md:flex-row flex-col bg-neutral-100 justify-evenly items-center md:px-10 px-4 py-10 w-full rounded-2xl">
                <h1 className="text-2xl text-red-700 font-bold text-center">Our Events</h1>
            </div>

            {loading ? <div className="flex justify-center w-full mt-10">
                <HashLoader color="#b91c1c" />
            </div> :
                <><div className="flex gap-4 flex-col sticky top-20 bg-neutral-100 bg-opacity-80 backdrop-blur-md border-2 border-gray-500 justify-evenly items-center py-4 w-full rounded-2xl z-10">
                    <label className="text-lg font-medium">Academic Year:</label>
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
                        <div className="w-full">
                            <div className="flex flex-wrap justify-center gap-6 w-full mt-10">
                                {pastEvents[selectedOption]?.map((event, index) => (
                                    <div
                                        key={index}
                                        className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform transform hover:scale-105 w-[300px] h-[400px] md:w-[400px] md:h-[500px]"
                                        onClick={() =>
                                            triggerPopup((prev) => ({
                                                isEnabled: prev.event === index ? !prev.isEnabled : true,
                                                event: index,
                                            }))
                                        }
                                    >
                                        {popup.isEnabled && popup.event === index ? (
                                            <div className="flex flex-col gap-2 h-full p-5 overflow-y-auto">
                                                <h4 className="text-2xl text-red-700 font-bold">{event.Title}</h4>
                                                <p className="text-sm text-gray-500">{event.Date}</p>
                                                <p className="text-gray-700 mb-4 whitespace-pre-line">{event.Description}</p>
                                                {event.Impact && (
                                                    <span className="p-4 w-full inline-block text-sm bg-red-100 text-red-700 text-center rounded-2xl">
                                                        {event.Impact}
                                                    </span>
                                                )}
                                                {event.Pdf_Link && (
                                                    <a
                                                        className="bg-red-700 text-white hover:bg-red-600 font-bold px-6 py-3 flex gap-1 justify-center items-center rounded-2xl"
                                                        href={event.Pdf_Link}
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        View PDF <ArrowRight size={20} />
                                                    </a>
                                                )}
                                            </div>
                                        ) : (
                                            <img
                                                src={event.Image_Link}
                                                alt={event.Title}
                                                className="w-full h-full object-cover"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}</>
            }
        </div>
    );
}

export default Events;
