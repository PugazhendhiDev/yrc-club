import React from "react";
import { Instagram, Linkedin } from "lucide-react";

function Footer() {
    return (
        <div className="flex flex-col gap-4 justify-center items-center pt-20 pb-10 px-4 md:px-10 bg-red-500 text-neutral-100">
            <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
                <div>
                    <h2 className="text-white font-bold text-lg mb-2">YRC RIT</h2>
                    <p className="text-sm">
                        Fostering humanitarian principles and a spirit of service among the youth.
                    </p>
                </div>

                <div>
                    <h2 className="text-white font-bold text-lg mb-2">Quick Links</h2>
                    <ul className="space-y-1 text-sm">
                        <li><a href="#about" className="hover:underline">About Us</a></li>
                        <li><a href="#team" className="hover:underline">Our Team</a></li>
                        <li><a href="#events" className="hover:underline">Events</a></li>
                        <li><a href="#donate" className="hover:underline">Donate</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-white font-bold text-lg mb-2">Contact</h2>
                    <p className="text-sm">Email: <a href="mailto:yrc@ritchennai.edu.in" className="hover:underline">yrc@ritchennai.edu.in</a></p>
                    <p className="text-sm">Phone: <a href="tel:+91 (044) 2751 2751" className="hover:underline">+91 (044) 2751 2751</a></p>
                    <p className="text-sm">Rajalakshmi Institute of Technology,<br />Bangalore Highway Road, Kuthambakkam, Chennai, Tamil Nadu - 600124</p>
                </div>

                <div>
                    <h2 className="text-white font-bold text-lg mb-2">Follow Us</h2>
                    <div className="flex gap-4 mt-2">
                        <a href="https://www.linkedin.com/company/youth-red-cross-rit/" aria-label="Facebook">
                            <Linkedin className="text-white w-5 h-5 hover:text-red-100" />
                        </a>
                        <a href="https://www.instagram.com/rit._.yrc/" aria-label="Instagram">
                            <Instagram className="text-white w-5 h-5 hover:text-red-100" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="w-full text-center border-t border-white pt-6 mt-6 text-sm">
                © {new Date().getFullYear()} YRC Club - RIT. All rights reserved.
            </div>
        </div>
    );
}

export default Footer;