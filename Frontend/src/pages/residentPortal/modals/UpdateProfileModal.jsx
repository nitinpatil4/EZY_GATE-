import React, { useState } from "react";
import { X } from "lucide-react";

const UpdateProfileModal = ({ resident, profile, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: resident.name || "",
    phone: profile.phone || "",
    familyMembers: profile.familyMembers || 0,
    vehicles: profile.vehicles || [],
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleVehicleChange = (index, e) => {
    const newVehicles = [...formData.vehicles];
    newVehicles[index][e.target.name] = e.target.value;
    setFormData({ ...formData, vehicles: newVehicles });
  };

  const addVehicle = () => {
    setFormData({
      ...formData,
      vehicles: [...formData.vehicles, { number: "", type: "" }],
    });
  };

  const removeVehicle = (index) => {
    const newVehicles = [...formData.vehicles];
    newVehicles.splice(index, 1);
    setFormData({ ...formData, vehicles: newVehicles });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Edit Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 transition"
          >
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                Phone
              </label>
              <input
                type="text"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="familyMembers"
                className="block text-sm font-medium text-gray-700"
              >
                Family Members
              </label>
              <input
                type="number"
                name="familyMembers"
                id="familyMembers"
                value={formData.familyMembers}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                Vehicles
              </h3>
              <div className="space-y-4">
                {formData.vehicles.map((vehicle, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-3 border rounded-md"
                  >
                    <input
                      type="text"
                      name="number"
                      placeholder="Vehicle Number"
                      value={vehicle.number}
                      onChange={(e) => handleVehicleChange(index, e)}
                      className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                    <input
                      type="text"
                      name="type"
                      placeholder="Vehicle Type"
                      value={vehicle.type}
                      onChange={(e) => handleVehicleChange(index, e)}
                      className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeVehicle(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addVehicle}
                className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                + Add Vehicle
              </button>
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md mr-2 hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Update Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfileModal;
