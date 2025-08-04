import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import { HashLoader } from "react-spinners";

function OurTeam() {
    const [coreMembers, setCoreMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    const coreMembersList = import.meta.env.VITE_CORE_MEMBERS_LIST;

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
    return (
        <div className='flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-10 px-4 md:px-10'>
            <div className="flex gap-10 md:flex-row flex-col bg-neutral-100 justify-evenly items-center md:px-10 px-4 py-10 w-full rounded-2xl">
                <h1 className="text-2xl text-red-700 font-bold text-center">Our Team</h1>
            </div>

            {loading ? <div className="flex justify-center w-full mt-10">
                <HashLoader color="#b91c1c" />
            </div> :
                (<div className="flex flex-wrap justify-center gap-6 w-full">
                    {
                        coreMembers.map((value, index) => (
                            <div
                                key={index}
                                className="bg-white shadow-md rounded-xl overflow-hidden cursor-pointer transition-transform transform hover:scale-105 w-[300px] h-[400px]"
                            >
                                <img
                                    src={value.Photo}
                                    alt={value.Name}
                                    className="w-full h-[80%] object-cover"
                                />
                                <div className="flex flex-col p-4 justify-center items-center">
                                    <h1 className="text-lg text-red-700 font-bold">{value.Name}</h1>
                                    <p className="text-gray-500">{value.Position}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
                )
            }
        </div >
    );
}

export default OurTeam;