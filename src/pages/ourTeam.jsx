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
        <>
            <section id="about" className="about our-team">
                <div className="container">
                    <h1 className="section-title">Our Team</h1>
                    {loading ? (<div className="loader-container">
                        <HashLoader color="#fecaca" />
                    </div>) :
                        (<div className="members-container">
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
                        )}
                </div>
            </section>
        </>
    );
}

export default OurTeam;