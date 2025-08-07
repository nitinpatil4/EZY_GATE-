import { useState } from "react";

const SocietyCreationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    gateCount: 1,
    numberOfBuildings: 1,
    totalFlats: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "gateCount" ||
        name === "numberOfBuildings" ||
        name === "totalFlats"
          ? parseInt(value) || ""
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting:", formData);

    // Example with fetch
    try {
      const res = await fetch("/api/societies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to create society");
      const data = await res.json();
      console.log("Created:", data);
      alert("Society created successfully!");
    } catch (err) {
      console.error(err);
      alert("Error creating society.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-bold mb-4 text-center">Add New Society</h2>

      {[
        { label: "Society Name", name: "name", type: "text" },
        { label: "Address", name: "address", type: "text" },
        { label: "City", name: "city", type: "text" },
        { label: "Pincode", name: "pincode", type: "text" },
        { label: "Number of Gates", name: "gateCount", type: "number", min: 1 },
        {
          label: "Number of Buildings",
          name: "numberOfBuildings",
          type: "number",
          min: 1,
        },
        { label: "Total Flats", name: "totalFlats", type: "number", min: 0 },
      ].map((field) => (
        <div key={field.name} className="flex flex-col">
          <label htmlFor={field.name} className="mb-1 font-medium">
            {field.label}
          </label>
          <input
            {...field}
            id={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            className="border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      ))}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default SocietyCreationForm;
