import React from "react";

const SelectFlatModal = ({ isOpen, onClose, societyData, onSelectFlat }) => {
  if (!isOpen) return null;

  // Group flats by wing and then by floor
  const wings = societyData.wings.map((wing) => {
    const floors = {};
    wing.flats.forEach((flat) => {
      if (!floors[flat.floor]) {
        floors[flat.floor] = [];
      }
      floors[flat.floor].push(flat);
    });
    return { ...wing, floors };
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">
              Select Your Flat
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-800 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>
          <p className="text-gray-600 mt-1">
            Select your wing and flat number from the layout below.
          </p>
        </div>

        <div className="p-6 overflow-y-auto flex-grow">
          <div className="space-y-8">
            {wings.map((wing) => (
              <div key={wing._id} className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                  Wing {wing.name}
                </h3>
                <div className="space-y-4">
                  {Object.entries(wing.floors)
                    .sort(([a], [b]) => b - a)
                    .map(([floor, flats]) => (
                      <div key={floor} className="flex items-center gap-4">
                        <div className="w-20 text-right">
                          <span className="font-semibold text-gray-700">
                            Floor {floor}
                          </span>
                        </div>
                        <div className="flex-1 grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
                          {flats
                            .sort((a, b) => a.number - b.number)
                            .map((flat) => (
                              <button
                                key={flat._id}
                                onClick={() =>
                                  onSelectFlat(wing.name, flat.number)
                                }
                                className={`p-2 rounded-md text-center transition-all duration-200 ${
                                  flat.available
                                    ? "bg-blue-100 text-blue-800 hover:bg-blue-600 hover:text-white hover:shadow-lg transform hover:-translate-y-1"
                                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                                }`}
                                disabled={!flat.available}
                              >
                                <span className="font-bold">{flat.number}</span>
                              </button>
                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectFlatModal;
