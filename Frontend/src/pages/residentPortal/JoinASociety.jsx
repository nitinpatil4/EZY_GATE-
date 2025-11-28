import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import {
  createResidentProfile,
  clearError,
  getSocieties,
  getWings,
} from "../../features/ResidentSlice";
import { Users, Building } from "lucide-react";
import SelectFlatModal from "./modals/SelectFlatModal";

const JoinASociety = () => {
  const [formData, setFormData] = useState({
    societyName: "",
    wingName: "",
    flatNumber: "",
    familyMembers: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { error, profile, loading, societies, flats } = useSelector(
    (state) => state.resident
  );

  // Fetch societies
  useEffect(() => {
    dispatch(getSocieties());
  }, [dispatch]);

  // Fetch wings when a society is selected
  useEffect(() => {
    if (formData.societyName) {
      dispatch(getWings(formData.societyName)); // ⬅ sending NAME (not ID)
    }
  }, [formData.societyName, dispatch]);

  // Match society by NAME
  const selectedSociety = societies.find(
    (s) => s.name === formData.societyName
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (error) dispatch(clearError());

    const payload = {
      societyName: formData.societyName, // ⬅ sending NAME as you requested
      wingName: formData.wingName,
      flatNumber: parseInt(formData.flatNumber),
      familyMembers: parseInt(formData.familyMembers),
    };

    dispatch(createResidentProfile(payload));
  };

  // Auto-navigate after success
  useEffect(() => {
    if (profile && !loading && !error) {
      navigate("/r-dashboard");
    }
  }, [profile, loading, error, navigate]);

  const handleSelectFlat = (wingName, flatNumber) => {
    setFormData({
      ...formData,
      wing: wingName,
      flatNumber: flatNumber,
    });
    setIsModalOpen(false);
  };

  const societyDataWithWings =
    selectedSociety && Array.isArray(wings) && wings.length > 0
      ? { ...selectedSociety, wings }
      : null;

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4">
                <Building className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                Join Your Society
              </h2>
              <p className="text-gray-600">Connect with your community</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border overflow-hidden">
              <div className="px-8 py-8">
                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Society Name */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Society Name
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <select
                        value={formData.societyName}
                        onChange={(e) => {
                          if (error) dispatch(clearError());
                          setFormData({
                            societyName: e.target.value,
                            wingName: "",
                            flatNumber: "",
                            familyMembers: formData.familyMembers,
                          });
                        }}
                        className="block w-full pl-10 pr-3 py-3 border rounded-lg bg-white"
                        required
                      >
                        <option value="" disabled>
                          Select your society
                        </option>
                        {societies.map((s) => (
                          <option key={s._id} value={s.name}>
                            {/* ⬆ storing NAME in state (not ID) */}
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Wing & Flat Selector modal button */}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    disabled={!formData.societyName}
                    className="w-full px-4 py-3 border rounded-lg bg-white hover:bg-gray-50"
                  >
                    {formData.wingName && formData.flatNumber
                      ? `Selected: Wing ${formData.wingName}, Flat ${formData.flatNumber}`
                      : "Select Wing and Flat"}
                  </button>

                  {/* Show selected wing + flat */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700">
                        Wing
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={formData.wingName}
                        className="w-full p-3 border rounded-lg bg-gray-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700">
                        Flat Number
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={formData.flatNumber}
                        className="w-full p-3 border rounded-lg bg-gray-100"
                      />
                    </div>
                  </div>

                  {/* Family Members */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">
                      Family Members
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={formData.familyMembers}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          familyMembers: e.target.value,
                        })
                      }
                      className="block w-full py-3 px-4 border rounded-lg"
                      required
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading || !formData.wing || !formData.flatNumber}
                    className="w-full py-3 text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 disabled:bg-gray-400"
                  >
                    {loading ? "Joining..." : "Join Society"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {societyDataWithWings && (
        <SelectFlatModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          societyData={societyDataWithWings}
          onSelectFlat={handleSelectFlat}
        />
      )}
    </>
  );
};

export default JoinASociety;
