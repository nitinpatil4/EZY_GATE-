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

const ComplaintRequest = ({ isInModal = false, onClose = null }) => {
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
        // If in modal, call onClose after 2 seconds
        if (isInModal) {
          setTimeout(() => {
            if (onClose) onClose();
          }, 2000);
        } else {
          // If not in modal, reset form after 3 seconds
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
        }
      })
      .catch((err) => {
        // Handle error, maybe show a notification
        console.error("Failed to submit complaint:", err);
      });
  };

  if (showSuccess) {
    const successContent = (
      <div className="p-8 text-center">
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
    );

    // If in modal, return just the success content
    if (isInModal) {
      return successContent;
    }

    // If not in modal, wrap with ResidentLayout
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
          {successContent}
        </div>
      </div>
    );
  }

  // Main form content
  const formContent = (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Raise a Complaint
            </h2>
            <p className="text-xs text-gray-500">
              We'll get back to you within 24 hours
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Category *
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className={`w-full px-3 py-2.5 rounded-lg border ${
              errors.category ? "border-red-300" : "border-gray-300"
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-sm`}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-xs mt-1">{errors.category}</p>
          )}
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Complaint Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Brief summary of the issue"
            className={`w-full px-3 py-2.5 rounded-lg border ${
              errors.title ? "border-red-300" : "border-gray-300"
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm`}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Provide detailed information about the complaint..."
            rows="3"
            className={`w-full px-3 py-2.5 rounded-lg border ${
              errors.description ? "border-red-300" : "border-gray-300"
            } focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none text-sm`}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Location (Optional)
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="e.g., Near main gate, 2nd floor corridor"
            className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-sm"
          />
        </div>

        {/* Urgency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Urgency Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["low", "medium", "high"].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, urgency: level }))
                }
                className={`px-3 py-2 rounded-lg border-2 font-medium transition text-sm ${
                  formData.urgency === level
                    ? level === "high"
                      ? "border-red-500 bg-red-50 text-red-700"
                      : level === "medium"
                      ? "border-amber-500 bg-amber-50 text-amber-700"
                      : "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Attach Images (Optional, max 3)
          </label>
          <div className="space-y-2">
            <label className="flex items-center justify-center w-full px-3 py-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition">
              <div className="flex flex-col items-center">
                <Camera className="w-6 h-6 text-gray-400 mb-1" />
                <span className="text-xs text-gray-600">
                  Click to upload images
                </span>
                <span className="text-xs text-gray-400">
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
              <div className="grid grid-cols-3 gap-2">
                {images.map((img, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={img.preview}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-20 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      <X className="w-3 h-3" />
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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition disabled:bg-blue-400 disabled:cursor-not-allowed shadow-sm hover:shadow-md mt-6"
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
          Your complaint will be reviewed by the society admin within 24 hours
        </p>
      </form>
    </div>
  );

  // If in modal, return just the form content without layout
  if (isInModal) {
    return formContent;
  }

  // If not in modal, wrap with ResidentLayout and full page styling
  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="flex-1 p-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg">{formContent}</div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintRequest;
