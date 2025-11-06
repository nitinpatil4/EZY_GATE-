import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  createSociety,
  clearCreatedSociety,
} from "../../features/SocietyAdminSlice";
import SocietyAdminSidebar from "../../components/sidebar/role_sidebars/SocietyAdminSidebar";

const SocietyCreationForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, isError, errorMessage, createdSociety } = useSelector(
    (state) => state.societyAdmin
  );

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
      [name]: ["gateCount", "numberOfBuildings", "totalFlats"].includes(name)
        ? parseInt(value) || ""
        : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createSociety(formData));
  };

  useEffect(() => {
    if (createdSociety) {
      alert("Society created successfully!");
      dispatch(clearCreatedSociety());
      navigate("/sa-dashboard");
    }
  }, [createdSociety, dispatch, navigate]);

  useEffect(() => {
    if (isError) {
      alert(`Error: ${errorMessage}`);
    }
  }, [isError, errorMessage]);

  const fields = [
    {
      label: "Society Name",
      name: "name",
      type: "text",
      placeholder: "e.g., Sunshine Apartments",
    },
    {
      label: "Address",
      name: "address",
      type: "text",
      placeholder: "e.g., 123 Main St",
    },
    { label: "City", name: "city", type: "text", placeholder: "e.g., Mumbai" },
    {
      label: "Pincode",
      name: "pincode",
      type: "text",
      placeholder: "e.g., 400001",
    },
    { label: "Number of Gates", name: "gateCount", type: "number", min: 1 },
    {
      label: "Number of Buildings",
      name: "numberOfBuildings",
      type: "number",
      min: 1,
    },
    {
      label: "Total Flats",
      name: "totalFlats",
      type: "number",
      min: 0,
      placeholder: "e.g., 150",
    },
  ];

  return (
    <div className="flex">
      <SocietyAdminSidebar />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-8 flex-grow">
        <div className="relative z-10 w-full max-w-2xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200 p-6 md:p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent">
              Create a New Society
            </h2>
            <p className="text-sm text-gray-600">
              Fill in the details below to get your society registered on the
              platform.
            </p>
          </div>

          {isError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm flex items-center">
                <span className="mr-2">⚠️</span>
                {errorMessage}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col">
                  <label
                    htmlFor={field.name}
                    className="block text-gray-700 mb-1 font-semibold text-xs"
                  >
                    {field.label}
                  </label>
                  <input
                    {...field}
                    id={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-sm border-gray-300 bg-gray-50"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-xl font-semibold hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mt-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creating Society...
                </div>
              ) : (
                "Create Society"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SocietyCreationForm;
