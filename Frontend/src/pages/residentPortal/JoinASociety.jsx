import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import {
  createResidentProfile,
  clearError,
  getSocieties,
  getFlats,
} from "../../features/ResidentSlice";
import { Home, Users, Building, Hash } from "lucide-react";
import SelectFlatModal from "./modals/SelectFlatModal";

const JoinASociety = () => {
  const [formData, setFormData] = useState({
    flatNumber: "",
    wing: "",
    familyMembers: "",
    societyName: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, profile, loading, societies, flats } = useSelector(
    (state) => state.resident
  );

  useEffect(() => {
    dispatch(getSocieties());
  }, [dispatch]);

  useEffect(() => {
    if (formData.societyName) {
      const selectedSociety = societies.find(
        (society) => society._id === formData.societyName
      );
      if (selectedSociety) {
        dispatch(getFlats(selectedSociety.name));
      }
    }
  }, [formData.societyName, dispatch, societies]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearError());
    dispatch(createResidentProfile(formData));
  };

  useEffect(() => {
    if (profile && !loading) {
      navigate("/g-dashboard");
    }
  }, [profile, loading, navigate]);

  const handleInputChange = (field, value) => {
    if (error) dispatch(clearError());
    setFormData({ ...formData, [field]: value });
  };

  const handleSelectFlat = (wing, flatNumber) => {
    setFormData({ ...formData, wing, flatNumber });
    setIsModalOpen(false);
  };

  const selectedSociety = societies.find(
    (society) => society._id === formData.societyName
  );

  const societyDataWithFlats = selectedSociety
    ? { ...selectedSociety, wings: flats }
    : null;

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="max-w-md mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <Building className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Join Your Society
              </h2>
              <p className="text-gray-600">
                Connect with your community and neighbors
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="px-8 py-8">
                {/* Error Display */}
                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">
                      {error || "Failed to join society. Please try again."}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Society Name */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Society Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Building className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        value={formData.societyName}
                        onChange={(e) =>
                          handleInputChange("societyName", e.target.value)
                        }
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900 placeholder-gray-500"
                        required
                        disabled={loading}
                      >
                        <option value="" disabled>
                          Select your society
                        </option>
                        {societies.map((society) => (
                          <option key={society._id} value={society._id}>
                            {society.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Wing + Flat */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      disabled={!formData.societyName || loading}
                      className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
                    >
                      Select Wing and Flat
                    </button>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                          Wing
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Hash className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            value={formData.wing}
                            readOnly
                            placeholder="A, B, C..."
                            required
                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-900"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                          Flat Number
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Home className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            value={formData.flatNumber}
                            readOnly
                            placeholder="101, 102..."
                            required
                            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-900"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Family Members */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Number of Family Members
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Users className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={formData.familyMembers}
                        onChange={(e) =>
                          handleInputChange("familyMembers", e.target.value)
                        }
                        placeholder="Enter number of members"
                        required
                        disabled={loading}
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-gray-900"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full flex justify-center items-center px-4 py-3 rounded-lg shadow-sm text-base font-medium text-white transition-all duration-200 ${
                      loading
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transform hover:scale-105"
                    }`}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Joining Society...
                      </>
                    ) : (
                      <>
                        <Building className="h-5 w-5 mr-2" />
                        Join Society
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-8 py-4">
                <p className="text-xs text-gray-500 text-center">
                  By joining, you agree to connect with your society community
                  and follow community guidelines.
                </p>
              </div>
            </div>

            {/* Extra Info */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Need help? Contact your society administrator
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Flat Selection Modal */}
      {societyDataWithFlats && (
        <SelectFlatModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          societyData={societyDataWithFlats}
          onSelectFlat={handleSelectFlat}
        />
      )}
    </>
  );
};

export default JoinASociety;
