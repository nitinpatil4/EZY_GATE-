import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPolls } from "../../features/SocietyAdminSlice";
import SocietyAdminSidebar from "../../components/sidebar/SocietyAdminSidebar";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const ViewPolls = () => {
  const dispatch = useDispatch();
  const { polls, loading, error } = useSelector((state) => state.societyAdmin);

  useEffect(() => {
    dispatch(getPolls());
  }, [dispatch]);

  return (
    <SocietyAdminLayout>
      <div className="flex">
        {/* <SocietyAdminSidebar /> */}
        <div className="min-h-screen bg-gray-50 px-4 py-8 flex-grow">
          <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              All Polls
            </h1>

            {loading && <p className="text-blue-500">Loading polls...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && !error && polls.length === 0 && (
              <p className="text-gray-500">No polls found.</p>
            )}

            <div className="space-y-4">
              {polls.map((poll) => (
                <div
                  key={poll._id}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <h2 className="text-xl font-semibold text-gray-800">
                    {poll.question}
                  </h2>
                  <ul className="mt-2 space-y-2">
                    {poll.options.map((option, index) => (
                      <li
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span>{option.option}</span>
                        <span>{option.votes} Votes</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default ViewPolls;
