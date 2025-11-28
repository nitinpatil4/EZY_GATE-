import React, { useMemo } from "react";

const SelectFlatModal = ({ isOpen, onClose, societyData, onSelectFlat }) => {
  if (!isOpen) return null;

  const processedWings = useMemo(() => {
    if (!Array.isArray(societyData?.wings)) return [];
    return societyData.wings.map((wing) => {
      const floors = {};
      (wing.flats || []).forEach((flat) => {
        const f = flat.floorNumber;
        if (!floors[f]) floors[f] = [];
        floors[f].push(flat);
      });
      return { ...wing, floors };
    });
  }, [societyData]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-xl overflow-hidden flex flex-col shadow-lg">
        <div className="p-6 border-b flex justify-between items-center bg-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            Select Flat — {societyData.name}
          </h2>
          <button onClick={onClose} className="text-gray-600 hover:text-black">
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-grow space-y-8">
          {processedWings.map((wing) => (
            <div key={wing._id} className="bg-gray-50 p-5 rounded-lg border">
              <div className="flex justify-between pb-3 border-b">
                <h3 className="text-lg font-semibold">Wing {wing.name}</h3>
                <span className="text-gray-700 text-sm">
                  {wing.floors ? Object.keys(wing.floors).length : 0} floors
                </span>
              </div>

              {Object.entries(wing.floors)
                .sort(([a], [b]) => b - a)
                .map(([floor, flats]) => (
                  <div key={floor} className="mt-4">
                    <span className="text-sm bg-gray-700 text-white px-3 py-1 rounded">
                      Floor {floor}
                    </span>

                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 mt-3">
                      {flats.map((flat) => (
                        <button
                          key={flat._id}
                          disabled={!flat.isActive}
                          onClick={() =>
                            onSelectFlat(wing.name, flat.flatNumber)
                          }
                          className={`p-3 rounded-lg border text-center ${
                            flat.isActive
                              ? "bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-600 hover:text-white"
                              : "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                          }`}
                        >
                          <div className="font-bold">{flat.flatNumber}</div>
                          <div className="text-xs opacity-70">
                            {flat.flatType}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectFlatModal;
