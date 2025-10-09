import React from 'react';
import groupPhoto from "../assets/groupPhoto.jpg";

function About() {
    return (
        <div className='flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-10 px-4 md:px-10'>
            <div className="flex gap-10 md:flex-row flex-col bg-neutral-100 justify-evenly items-center md:px-10 px-4 py-10 w-full rounded-2xl">
                <h1 className="text-2xl text-red-700 text-center font-bold">Welcome to the Youth Red Cross Club (YRC)</h1>
            </div>

            <div className='w-full max-w-[55.5rem] h-full md:h-[500px] bg-red-700 overflow-hidden rounded-2xl'>
                <img className="w-full h-full object-contain" src={groupPhoto} />
            </div>

            <div className="flex gap-4 flex-col bg-neutral-100 justify-center items-start md:px-10 px-4 py-10 w-full rounded-2xl">
                <p>The Youth Red Cross is a voluntary humanitarian organization dedicated to fostering health, safety, service, and social responsibility among youth. Rooted in the core principles of the Red Cross—humanity, impartiality, neutrality, independence, voluntary service, unity, and universality—our club empowers students to lead with empathy, serve their communities, and respond effectively in times of need.</p>
                <p>At our institution, the YRC serves as a welfare-driven club that nurtures leadership, compassion, and awareness among students through a variety of educational, social, and wellness-based initiatives. Through hands-on experiences, workshops, and outreach programs, we build a culture of care and civic responsibility.</p>
                <h1 className="text-2xl text-red-700 font-bold">What We Do:</h1>
                <ul className="list-disc list-inside space-y-1">
                    <li>Promote health and hygiene awareness</li>
                    <li>Organize emergency and disaster preparedness training</li>
                    <li>Foster leadership and team-building skills</li>
                    <li>Serve the community through service-oriented programs</li>
                    <li>Encourage youth participation in social causes</li>
                </ul>
            </div>
        </div>
    );
}

export default About;