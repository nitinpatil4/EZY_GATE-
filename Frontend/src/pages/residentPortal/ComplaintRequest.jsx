import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { requestComplaint } from "../../features/ResidentSlice";
import {
  Send,
  AlertCircle,
  Home,
  User,
  Phone,
  FileText,
  Camera,
  X,
} from "lucide-react";
import ResidentLayout from "../../layout/ResidentLayout";

const ComplaintRequest = () => {
  const dispatch = useDispatch();
  const { loading: isSubmitting, error } = useSelector(
    (state) => state.resident
  );

  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    location: "",
    urgency: "medium",
  });

  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = [
    "Plumbing",
    "Electrical",
    "Cleaning",
    "Security",
    "Parking",
    "Noise Complaint",
    "Common Area",
    "Lift/Elevator",
    "Water Supply",
    "Other",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 3) {
      setErrors((prev) => ({ ...prev, images: "Maximum 3 images allowed" }));
      return;
    }

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
    }));

    setImages((prev) => [...prev, ...newImages]);
    setErrors((prev) => ({ ...prev, images: "" }));
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.category) newErrors.category = "Please select a category";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const complaintFormData = new FormData();
    complaintFormData.append("category", formData.category);
    complaintFormData.append("title", formData.title);
    complaintFormData.append("description", formData.description);
    complaintFormData.append("location", formData.location);
    complaintFormData.append("urgency", formData.urgency);
    images.forEach((image) => {
      complaintFormData.append("images", image.file);
    });

    dispatch(requestComplaint(complaintFormData))
      .unwrap()
      .then(() => {
        setShowSuccess(true);
        setTimeout(() => {
          setFormData({
            category: "",
            title: "",
            description: "",
            location: "",
            urgency: "medium",
          });
          setImages([]);
          setShowSuccess(false);
        }, 3000);
      })
      .catch((err) => {
        // Handle error, maybe show a notification
        console.error("Failed to submit complaint:", err);
      });
  };

  if (showSuccess) {
    return (
      <ResidentLayout>
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Complaint Submitted!
            </h2>
            <p className="text-gray-600">
              Your complaint has been sent to the society admin. You'll receive
              updates soon.
            </p>
          </div>
        </div>
      </ResidentLayout>
    );
  }

  return (
    <ResidentLayout>
      <div className="flex min-h-screen bg-gray-100">
        <div className="flex-1 p-8">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-t-2xl shadow-lg p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    Raise a Complaint
                  </h1>
                  <p className="text-sm text-gray-500">
                    We'll get back to you within 24 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-b-2xl shadow-lg p-6 space-y-6"
            >
              {/* Complaint Details Section */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  Complaint Details
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.category ? "border-red-300" : "border-gray-300"
                    } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition bg-white`}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.category}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Complaint Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Brief summary of the issue"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.title ? "border-red-300" : "border-gray-300"
                    } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition`}
                  />
                  {errors.title && (
                    <p className="text-red-500 text-xs mt-1">{errors.title}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Provide detailed information about the complaint..."
                    rows="4"
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.description ? "border-red-300" : "border-gray-300"
                    } focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition resize-none`}
                  />
                  {errors.description && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location (Optional)
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Near main gate, 2nd floor corridor"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Urgency Level
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["low", "medium", "high"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, urgency: level }))
                        }
                        className={`px-4 py-3 rounded-lg border-2 font-medium transition ${
                          formData.urgency === level
                            ? level === "high"
                              ? "border-red-500 bg-red-50 text-red-700"
                              : level === "medium"
                              ? "border-yellow-500 bg-yellow-50 text-yellow-700"
                              : "border-green-500 bg-green-50 text-green-700"
                            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                        }`}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attach Images (Optional, max 3)
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center justify-center w-full px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition">
                      <div className="flex flex-col items-center">
                        <Camera className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-600">
                          Click to upload images
                        </span>
                        <span className="text-xs text-gray-400 mt-1">
                          PNG, JPG up to 5MB
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>

                    {images.length > 0 && (
                      <div className="grid grid-cols-3 gap-3">
                        {images.map((img, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={img.preview}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg border border-gray-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {errors.images && (
                      <p className="text-red-500 text-xs">{errors.images}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 transition disabled:bg-indigo-400 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Complaint
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center">
                Your complaint will be reviewed by the society admin within 24
                hours
              </p>
            </form>
          </div>
        </div>
      </div>{" "}
    </ResidentLayout>
  );
};

export default ComplaintRequest;
