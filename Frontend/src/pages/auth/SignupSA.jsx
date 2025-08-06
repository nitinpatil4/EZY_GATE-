// SocietyAdminSignup.jsx

import React, { useState } from "react";
import axios from "axios";

const SocietyAdminSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    securityQuestion: "",
    securityAnswer: "",
    societyName: "",
    address: "",
    city: "",
    pincode: "",
    gateCount: 1,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("/api/auth/signup-society-admin", {
        user: {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          securityQuestion: formData.securityQuestion,
          securityAnswer: formData.securityAnswer,
          role: "society_admin",
        },
        society: {
          name: formData.societyName,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
          gateCount: formData.gateCount,
        },
      });

      setMessage("Signup successful! Please login.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Society Admin Signup
      </h2>
      {message && <p className="mb-4 text-center text-red-500">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="email"
          placeholder="Email or Phone"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="securityQuestion"
          placeholder="Security Question"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="securityAnswer"
          placeholder="Security Answer"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <hr className="my-4" />
        <h3 className="text-lg font-semibold">Society Details</h3>

        <input
          type="text"
          name="societyName"
          placeholder="Society Name"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="pincode"
          placeholder="Pincode"
          required
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="gateCount"
          placeholder="Number of Gates"
          min="1"
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Signing Up..." : "Sign Up as Society Admin"}
        </button>
      </form>
    </div>
  );
};

export default SocietyAdminSignup;
