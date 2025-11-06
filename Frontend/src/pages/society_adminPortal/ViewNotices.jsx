import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNotices } from "../../features/SocietyAdminSlice";
import SocietyAdminSidebar from "../../components/sidebar/role_sidebars/SocietyAdminSidebar";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const ViewNotices = () => {
  const dispatch = useDispatch();
  const { notices, loading, error } = useSelector(
    (state) => state.societyAdmin
  );

  useEffect(() => {
    dispatch(getNotices());
  }, [dispatch]);

  return (
    <SocietyAdminLayout>
      <div className="flex">
        <SocietyAdminSidebar />
        <div className="min-h-screen bg-gray-50 px-4 py-8 flex-grow">
          <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              All Notices
            </h1>

            {loading && <p className="text-blue-500">Loading notices...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && !error && notices.length === 0 && (
              <p className="text-gray-500">No notices found.</p>
            )}

            <div className="space-y-4">
              {notices.map((notice) => (
                <div
                  key={notice._id}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <h2 className="text-xl font-semibold text-gray-800">
                    {notice.title}
                  </h2>
                  <p className="text-sm text-gray-500 mb-2">
                    Category: {notice.category}
                  </p>
                  <p className="text-gray-700">{notice.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default ViewNotices;
