import React, { useState, useEffect } from "react";
import { createGuardProfile, getSocieties } from "../../features/GuardSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AssociateSociety = () => {
  const [societyName, setSocietyName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const dispatch = useDispatch();
  const { societies, loading } = useSelector((state) => state.guard);

  useEffect(() => {
    dispatch(getSocieties());
  }, [dispatch]);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newGuard = {
      societyName,
      contactNumber,
    };
    //API call
    const result = await dispatch(createGuardProfile(newGuard));
    if (createGuardProfile.fulfilled.match(result)) {
      navigate("/g-dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="px-8 pt-8 pb-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  ></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Associate Society
              </h2>
              <p className="text-gray-600 text-sm">
                Connect your security service with a residential society
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="px-8 pb-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Society Name
                </label>
                <div className="relative">
                  <select
                    value={societyName}
                    onChange={(e) => setSocietyName(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 outline-none text-gray-900 placeholder-gray-500"
                    disabled={loading}
                  >
                    <option value="" disabled>
                      Select a society
                    </option>
                    {societies.map((society) => (
                      <option key={society._id} value={society.name}>
                        {society.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contact Number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 outline-none text-gray-900 placeholder-gray-500"
                    placeholder="Enter contact number"
                  />
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl focus:ring-4 focus:ring-blue-50 focus:outline-none"
              >
                Associate Society
              </button>
            </div>
          </div>
        </div>

        {/* Footer text */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Secure your community with professional guard services
          </p>
        </div>
      </div>
    </div>
  );
};

export default AssociateSociety;
