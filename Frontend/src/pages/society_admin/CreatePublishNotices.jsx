import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

// Create/Publish Notices page (copied from Publish Notice form)
// - Uses React state to store form values
// - Tailwind CSS for responsive styling
// - Cancel navigates back to the notices list page
const CreatePublishNotices = () => {
  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [date, setDate] = useState(today);
  const [attachment, setAttachment] = useState(null);

  const navigate = useNavigate();

  // File selection handler (PDF or image)
  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0] ? event.target.files[0] : null;
    setAttachment(file);
  };

  // Submit handler: placeholder for future API integration
  const handlePublish = (event) => {
    event.preventDefault();

    const payload = {
      title,
      description,
      category,
      date,
      attachmentName: attachment ? attachment.name : null,
      attachmentType: attachment ? attachment.type : null,
    };

    // eslint-disable-next-line no-console
    console.log("Publish Notice Payload:", payload);
  };

  // Navigate back to notices list page
  const handleCancel = () => {
    navigate("/sa-create-notices");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md p-6 md:p-8">
        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Publish Notice</h1>

        {/* Form */}
        <form className="mt-6 space-y-5" onSubmit={handlePublish}>
          {/* Notice Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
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
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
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
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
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

          {/* Date */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">
              Date
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Attachment (optional) */}
          <div>
            <label htmlFor="attachment" className="block text-sm font-medium text-gray-700">
              Attachment (optional)
            </label>
            <input
              id="attachment"
              type="file"
              accept="application/pdf,image/*"
              onChange={handleFileChange}
              className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {attachment ? (
              <p className="mt-2 text-xs text-gray-600">Selected: {attachment.name}</p>
            ) : null}
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePublishNotices;
