import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  MapPin,
  Navigation,
  Hash,
  Plus,
  Trash2,
  Save,
  AlertCircle,
  CheckCircle2,
  Home,
} from "lucide-react";
import {
  createSociety,
  clearCreatedSociety,
} from "../../features/SocietyAdminSlice";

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
    wings: [],
  });

  const [localError, setLocalError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "gateCount" ? parseInt(value) || "" : value,
    }));
  };

  const addWing = () => {
    setFormData((prev) => ({
      ...prev,
      wings: [...prev.wings, { name: "", floors: "", flatsPerFloor: "" }],
    }));
  };

  const removeWing = (index) => {
    setFormData((prev) => ({
      ...prev,
      wings: prev.wings.filter((_, i) => i !== index),
    }));
  };

  const updateWing = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.wings];
      updated[index][field] = value;
      return { ...prev, wings: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    // Basic Validation
    if (!formData.name || !formData.address || !formData.city) {
      setLocalError("Please fill in all basic society details.");
      return;
    }

    if (formData.wings.length === 0) {
      setLocalError("Please add at least one wing configuration.");
      return;
    }

    // Check if wing details are filled
    const invalidWing = formData.wings.find(
      (w) => !w.name || !w.floors || !w.flatsPerFloor
    );
    if (invalidWing) {
      setLocalError(
        "Please ensure all wing details (Name, Floors, Flats) are filled."
      );
      return;
    }

    const payload = {
      ...formData,
      numberOfBuildings: formData.wings.length,
    };

    await dispatch(createSociety(payload));
  };

  useEffect(() => {
    if (createdSociety) {
      // Small timeout to allow user to see success state before redirect
      const timer = setTimeout(() => {
        dispatch(clearCreatedSociety());
        navigate("/sa-society");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [createdSociety, dispatch, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 text-center sm:text-left sm:flex sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              Register New Society
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Configure the society details and structure below.
            </p>
          </div>
          {/* Steps Indicator (Visual Only) */}
          <div className="hidden sm:flex items-center space-x-2 text-sm font-medium text-gray-400">
            <span className="text-indigo-600">Details</span>
            <div className="w-8 h-px bg-gray-300"></div>
            <span
              className={formData.wings.length > 0 ? "text-indigo-600" : ""}
            >
              Structure
            </span>
            <div className="w-8 h-px bg-gray-300"></div>
            <span>Review</span>
          </div>
        </div>

        {/* Alerts / Feedback */}
        {(localError || isError) && (
          <div className="mb-6 rounded-lg bg-red-50 p-4 border border-red-200 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            <div className="text-sm text-red-700 font-medium">
              {localError || errorMessage}
            </div>
          </div>
        )}

        {createdSociety && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 border border-green-200 flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
            <div className="text-sm text-green-700 font-medium">
              Society created successfully! Redirecting...
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Society Details Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-gray-500" />
              <h3 className="text-lg font-semibold text-gray-800">
                Society Information
              </h3>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Society Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Home className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Galaxy Heights"
                    className="block w-full pl-10 rounded-lg border-gray-300 border py-2.5 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all"
                  />
                </div>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address Line
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street Address, Area"
                    className="block w-full pl-10 rounded-lg border-gray-300 border py-2.5 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Navigation className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="block w-full pl-10 rounded-lg border-gray-300 border py-2.5 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pincode
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Hash className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="block w-full pl-10 rounded-lg border-gray-300 border py-2.5 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Gates
                </label>
                <input
                  type="number"
                  min="1"
                  name="gateCount"
                  value={formData.gateCount}
                  onChange={handleChange}
                  className="block w-full rounded-lg border-gray-300 border py-2.5 px-3 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Wings Configuration */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
                  {formData.wings.length}
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Wing Configuration
                </h3>
              </div>
              <button
                type="button"
                onClick={addWing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors"
              >
                <Plus className="h-4 w-4" />
                Add Wing
              </button>
            </div>

            <div className="p-6">
              {formData.wings.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                  <Building2 className="mx-auto h-12 w-12 text-gray-300" />
                  <p className="mt-2 text-sm text-gray-500">
                    No wings added yet.
                  </p>
                  <button
                    type="button"
                    onClick={addWing}
                    className="mt-2 text-indigo-600 hover:text-indigo-500 text-sm font-medium"
                  >
                    Create your first wing
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Header Row for Wings (Desktop) */}
                  <div className="hidden md:grid grid-cols-12 gap-4 px-2 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <div className="col-span-4">Wing Name</div>
                    <div className="col-span-3">Floors</div>
                    <div className="col-span-3">Flats / Floor</div>
                    <div className="col-span-2 text-right">Actions</div>
                  </div>

                  {formData.wings.map((wing, index) => (
                    <div
                      key={index}
                      className="group relative bg-white border border-gray-200 rounded-lg p-4 md:py-2 md:px-2 md:border-0 md:bg-transparent md:grid md:grid-cols-12 md:gap-4 md:items-center hover:bg-gray-50 transition-colors"
                    >
                      <div className="col-span-4 mb-3 md:mb-0">
                        <label className="md:hidden text-xs font-semibold text-gray-500 mb-1 block">
                          Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. A Wing"
                          value={wing.name}
                          onChange={(e) =>
                            updateWing(index, "name", e.target.value)
                          }
                          className="w-full rounded-md border-gray-300 border py-2 px-3 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="col-span-3 mb-3 md:mb-0">
                        <label className="md:hidden text-xs font-semibold text-gray-500 mb-1 block">
                          Floors
                        </label>
                        <input
                          type="number"
                          placeholder="Total Floors"
                          value={wing.floors}
                          onChange={(e) =>
                            updateWing(index, "floors", e.target.value)
                          }
                          className="w-full rounded-md border-gray-300 border py-2 px-3 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="col-span-3 mb-3 md:mb-0">
                        <label className="md:hidden text-xs font-semibold text-gray-500 mb-1 block">
                          Flats per Floor
                        </label>
                        <input
                          type="number"
                          placeholder="Count"
                          value={wing.flatsPerFloor}
                          onChange={(e) =>
                            updateWing(index, "flatsPerFloor", e.target.value)
                          }
                          className="w-full rounded-md border-gray-300 border py-2 px-3 text-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="col-span-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => removeWing(index)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                          title="Remove Wing"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Processing...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Create Society
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SocietyCreationForm;
