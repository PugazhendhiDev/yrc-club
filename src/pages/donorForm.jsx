import React, { useState } from 'react';
import Select from "react-dropdown-select";
import { ToastContainer, toast } from 'react-toastify';
import { HashLoader } from "react-spinners";

function DonorForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        regno: "",
        dept: "",
        year: "",
        bloodGroup: "",
        age: "",
        weight: "",
        lastDonatedDate: "",
        address: "",
        accommodation: "",
        hasDonatedBefore: false,
    });

    const [isSubmit, setIsSubmit] = useState(false);

    const yearOptions = [
        { id: "I", name: "I" },
        { id: "II", name: "II" },
        { id: "III", name: "III" },
        { id: "IV", name: "IV" },
    ];

    const bloodGroupOptions = [
        { id: "A+", name: "A+" },
        { id: "A-", name: "A-" },
        { id: "B+", name: "B+" },
        { id: "B-", name: "B-" },
        { id: "AB+", name: "AB+" },
        { id: "AB-", name: "AB-" },
        { id: "O+", name: "O+" },
        { id: "O-", name: "O-" },
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (parseInt(formData.age) < 18) {
            toast.error("You must be at least 18 years old to register.");
            return;
        }

        if (formData.phone.length !== 10 || !/^\d{10}$/.test(formData.phone)) {
            toast.error("Phone number must be exactly 10 digits.");
            return;
        }

        if (!emailRegex.test(formData.email)) {
            toast.error("Please enter a valid email address.");
            return;
        }

        if (!formData.year) {
            toast.error("Please select your year.");
            return;
        }

        if (!formData.bloodGroup) {
            toast.error("Please select your blood group.");
            return;
        }

        if (!formData.accommodation) {
            toast.error("Please select your accommodation.");
            return;
        }

        if (formData.hasDonatedBefore && !formData.lastDonatedDate) {
            toast.error("Please provide your last donated date.");
            return;
        }

        try {
            setIsSubmit(true);
            const formBody = new URLSearchParams(formData).toString();

            const response = await fetch(
                import.meta.env.VITE_DONOR_FORM,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: formBody,
                }
            );

            if (response.ok) {
                toast.success("Registration submitted successfully!");
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    regno: "",
                    dept: "",
                    year: "",
                    bloodGroup: "",
                    age: "",
                    weight: "",
                    lastDonatedDate: "",
                    address: "",
                    accommodation: "",
                    hasDonatedBefore: false,
                });
                setIsSubmit(false);
            } else {
                toast.error("Failed to submit. Please try again later.");
                setIsSubmit(false);
            }
        } catch (error) {
            toast.error("Error submitting form:", error);
            setIsSubmit(false);
        }
    };

    return (
        <>
            <ToastContainer />
            <div className='flex flex-col gap-4 w-full min-h-screen h-full justify-start items-center pt-20 pb-10 px-4 md:px-10 bg-[url("assets/bloodDonation.png")] bg-center bg-no-repeat bg-cover'>

                <div className="max-w-5xl mx-auto bg-red-50 bg-opacity-80 backdrop-blur-md rounded-2xl p-8 mt-4 shadow-md">
                    <div className="flex gap-10 md:flex-row flex-col bg-neutral-100 justify-evenly items-center md:px-10 px-4 py-10 w-full mb-4 rounded-2xl">
                        <h1 className="text-2xl text-red-700 text-center font-bold">Become a Donor</h1>
                    </div>

                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <div className="flex flex-col md:flex-row md:space-x-8">
                            <div className="flex flex-col space-y-4 flex-1">
                                <label className="font-semibold text-gray-700">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="font-semibold text-gray-700">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="font-semibold text-gray-700">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter your phone number"
                                    value={formData.phone}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="font-semibold text-gray-700">Register Number</label>
                                <input
                                    type="text"
                                    name="regno"
                                    placeholder="Enter your register number"
                                    value={formData.regno}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="font-semibold text-gray-700">Department</label>
                                <input
                                    type="text"
                                    name="dept"
                                    placeholder="Enter your department"
                                    value={formData.dept}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="font-semibold text-gray-700">Year</label>
                                <Select
                                    style={{
                                        padding: "10px",
                                        borderRadius: "10px",
                                        border: "2px solid #fecaca",
                                        backgroundColor: "#ffffff",
                                    }}
                                    options={yearOptions}
                                    labelField="name"
                                    valueField="id"
                                    values={formData.year ? [{ id: formData.year, name: formData.year }] : []}
                                    placeholder="Select your year"
                                    onChange={(values) => {
                                        setFormData({ ...formData, year: values[0]?.id || "" });
                                    }}
                                />
                            </div>

                            <div className="flex flex-col space-y-4 flex-1 mt-8 md:mt-0">
                                <label className="font-semibold text-gray-700">Blood Group</label>
                                <Select
                                    style={{
                                        padding: "10px",
                                        borderRadius: "10px",
                                        border: "2px solid #fecaca",
                                        backgroundColor: "#ffffff",
                                    }}
                                    options={bloodGroupOptions}
                                    labelField="name"
                                    valueField="id"
                                    values={formData.bloodGroup ? [{ id: formData.bloodGroup, name: formData.bloodGroup }] : []}
                                    placeholder="Select your blood group"
                                    onChange={(values) => {
                                        setFormData({ ...formData, bloodGroup: values[0]?.id || "" });
                                    }}
                                />

                                <label className="font-semibold text-gray-700">Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    placeholder="Enter your age"
                                    value={formData.age}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="font-semibold text-gray-700">Weight (kg)</label>
                                <input
                                    type="number"
                                    name="weight"
                                    placeholder="Enter your weight"
                                    value={formData.weight}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="inline-flex items-center space-x-2 text-gray-700">
                                    <input
                                        type="checkbox"
                                        name="hasDonatedBefore"
                                        checked={formData.hasDonatedBefore}
                                        onChange={handleChange}
                                        className="form-checkbox h-5 w-5 text-red-700 cursor-pointer"
                                    />
                                    <span>Have you donated blood before?</span>
                                </label>

                                {formData.hasDonatedBefore && (
                                    <>
                                        <label className="font-semibold text-gray-700">Last Donated Date</label>
                                        <input
                                            type="date"
                                            name="lastDonatedDate"
                                            value={formData.lastDonatedDate}
                                            max={new Date().toISOString().split("T")[0]}
                                            required
                                            onChange={handleChange}
                                            className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                        />
                                    </>
                                )}

                                <label className="font-semibold text-gray-700">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Enter your address"
                                    value={formData.address}
                                    required
                                    onChange={handleChange}
                                    className="border-2 border-red-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                                />

                                <label className="block text-gray-700 mb-2">Hosteller/Day Scholar:</label>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="accommodation"
                                            value="Hosteller"
                                            checked={formData.accommodation === "Hosteller"}
                                            onChange={handleChange}
                                            className="form-radio h-5 w-5 text-red-700 cursor-pointer"
                                        />
                                        <span className="ml-2 text-gray-700">Hosteller</span>
                                    </label>
                                    <label className="inline-flex items-center">
                                        <input
                                            type="radio"
                                            name="accommodation"
                                            value="Day Scholar"
                                            checked={formData.accommodation === "Day Scholar"}
                                            onChange={handleChange}
                                            className="form-radio h-5 w-5 text-red-700 cursor-pointer"
                                        />
                                        <span className="ml-2 text-gray-700">Day Scholar</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmit}
                            className={`w-full mt-6 py-3 rounded-2xl font-bold text-white ${isSubmit ? "bg-red-300 cursor-not-allowed" : "bg-red-700 hover:bg-red-800"
                                } flex justify-center items-center gap-3`}
                        >
                            {isSubmit ? <HashLoader size={20} color="#fff" /> : "Submit Registration"}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default DonorForm;