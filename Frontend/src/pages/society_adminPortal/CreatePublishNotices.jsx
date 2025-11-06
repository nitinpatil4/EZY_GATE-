import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { publishNotice } from "../../features/SocietyAdminSlice";
import SocietyAdminSidebar from "../../components/sidebar/role_sidebars/SocietyAdminSidebar";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";

const CreatePublishNotices = () => {
  const { loading, error, notice } = useSelector((state) => state.societyAdmin);
  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Submit handler: placeholder for future API integration
  const handlePublish = async (event) => {
    event.preventDefault();

    const payload = {
      title,
      description,
      category,
    };

    const result = await dispatch(publishNotice(payload));
    if (publishNotice.fulfilled.match(result)) {
      navigate("/sa-create-notices");
    }
  };

  // Navigate back to notices list page
  const handleCancel = () => {
    navigate("/sa-create-notices");
  };

  return (
    <SocietyAdminLayout>
      <div className="flex">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 flex-grow">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-6 md:p-8">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Publish Notice
            </h1>
            {error && <p className="text-red-500">{error}</p>}
            {notice && <p className="text-green-500">Notice published!</p>}

            {/* Form */}
            <form className="mt-6 space-y-5" onSubmit={handlePublish}>
              {/* Notice Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700"
                >
                  Notice Title
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter notice title"
                  className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Notice Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700"
                >
                  Notice Description
                </label>
                <textarea
                  id="description"
                  required
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write your notice details here..."
                  className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-700"
                >
                  Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="General">General</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Events">Events</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Link
                  to="/sa-view-notices"
                  className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                >
                  View Notices
                </Link>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                >
                  {loading ? "Publishing..." : "Publish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </SocietyAdminLayout>
  );
};

export default CreatePublishNotices;
