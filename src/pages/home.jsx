import React, { useState, useEffect } from 'react';
import bgImage from "../assets/bgImage.avif";
import { Link } from 'react-router';
import { ArrowRight, AlertCircle, Users, Calendar, HeartIcon } from 'lucide-react';
import Papa from "papaparse";

function HomePage() {
    const [upcomingEvents, setUpcomingEvents] = useState([]);

    const upcomingEventLink = import.meta.env.VITE_UPCOMING_EVENTS;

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

    return (
        <div className='flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-10 px-4 md:px-10'>

            <div className="relative w-full h-[85vh] rounded-2xl overflow-hidden">
                <img
                    src={bgImage}
                    alt="cover"
                    className="w-full h-full bg-red-700 object-cover"
                />

                <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4 gap-10">
                    <h1 className="text-white text-5xl md:text-6xl font-bold">
                        Making a Difference Through Compassion
                    </h1>
                    <p className="text-white text-lg md:w-1/2">
                        Join us in our mission to serve humanity and create positive change in our community through the Youth Red Cross movement at RIT.
                    </p>

                    <Link
                        className="bg-white text-red-700 hover:bg-red-100 font-bold px-6 py-3 flex gap-1 justify-center items-center rounded-full"
                        to={"/donor-registration"}
                    >
                        Become a Donor <ArrowRight size={20} />
                    </Link>
                </div>
            </div>

            <div className="flex gap-2 bg-red-700 justify-start items-center md:px-10 px-4 py-10 w-full rounded-2xl">
                <AlertCircle size={24} color="#ffffff" />
                <div>
                    <span className="text-white font-bold">Upcoming Event: </span>
                    {upcomingEvents.length > 0 ? (
                        <>
                            <span className="text-white">{upcomingEvents[0].Title}</span>
                            {upcomingEvents[0].Link && <a className="text-white hover:text-gray-200 ml-2 border-l-2 pl-2 font-bold" href={upcomingEvents[0].Link}>{upcomingEvents[0].LinkName || "Click Here"}</a>}
                        </>
                    ) : (
                        <span className="text-white">No Upcoming Event</span>
                    )}
                </div>
            </div>

            <div className="flex gap-10 md:flex-row flex-col bg-neutral-100 justify-evenly items-center md:px-10 px-4 py-10 w-full rounded-2xl">
                <div className="flex flex-col gap-2 justify-center items-center">
                    <Users size={48} color="#b91c1c" />
                    <div className="text-2xl text-red-700 font-bold">500+</div>
                    <div className="text-gray-500">Active Members</div>
                </div>
                <div className="flex flex-col gap-2 justify-center items-center">
                    <Calendar size={48} color="#b91c1c" />
                    <div className="text-2xl text-red-700 font-bold">50+</div>
                    <div className="text-gray-500">Annual Events</div>
                </div>
                <div className="flex flex-col gap-2 justify-center items-center">
                    <HeartIcon size={48} color="#b91c1c" />
                    <div className="text-2xl text-red-700 font-bold">1000+</div>
                    <div className="text-gray-500">Lives Impacted</div>
                </div>
            </div>

            {upcomingEvents.length > 0 && (<>
                <div className="flex gap-10 md:flex-row flex-col bg-neutral-100 justify-evenly items-center md:px-10 px-4 py-10 w-full rounded-2xl">
                    <h1 className="text-2xl text-red-700 text-center font-bold">Upcoming Events</h1>
                </div>
                {upcomingEvents.map((event, index) => (
                    <div className="flex gap-10 bg-neutral-100 items-center md:px-10 px-4 py-10 w-full rounded-2xl" key={index}>
                        <Calendar size={24} color='#b91c1c' className="hidden md:block" />
                        <div>
                            <h1 className="text-2xl text-red-700 font-bold">{event.Title}</h1>
                            <p className="text-gray-500">{event.Date}</p>
                            <p className="text-gray-500">{event.Description}</p>
                            {event.Link && <a className="text-red-700 hover:text-red-800 font-bold" href={event.Link}>{event.LinkName || "Click Here"}</a>}
                        </div>
                    </div>))}
            </>)}
        </div>
    );
}

export default HomePage;