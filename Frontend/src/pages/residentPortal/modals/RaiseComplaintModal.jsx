import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  requestComplaint,
  getComplaints,
} from "../../../features/ResidentSlice";
import { Send, Camera, X } from "lucide-react";

const RaiseComplaintModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const { loading: isSubmitting } = useSelector((state) => state.resident);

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
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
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
    }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const removeImage = (index) =>
    setImages((prev) => prev.filter((_, i) => i !== index));

  const validateForm = () => {
    const newErrors = {};
    if (!formData.category) newErrors.category = "Please select a category";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.description.trim())
      newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const data = new FormData();
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));
    images.forEach((img) => data.append("images", img.file));

    dispatch(requestComplaint(data))
      .unwrap()
      .then(() => {
        setShowSuccess(true);
        dispatch(getComplaints());
        setTimeout(() => onClose(), 1300);
      });
  };

  if (showSuccess) {
    return (
      <div className="p-10 text-center">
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
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Complaint Submitted!
        </h2>
        <p className="text-gray-600 text-sm">You'll get updates soon.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Category */}
      <select
        name="category"
        value={formData.category}
        onChange={handleInputChange}
        className={`w-full px-3 py-3 border rounded-md text-sm ${
          errors.category && "border-red-400"
        }`}
      >
        <option value="">Select Category *</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {errors.category && (
        <p className="text-xs text-red-500">{errors.category}</p>
      )}

      {/* Title */}
      <input
        name="title"
        placeholder="Complaint Title *"
        value={formData.title}
        onChange={handleInputChange}
        className={`w-full px-3 py-3 border rounded-md text-sm ${
          errors.title && "border-red-400"
        }`}
      />
      {errors.title && <p className="text-xs text-red-500">{errors.title}</p>}

      {/* Description */}
      <textarea
        name="description"
        placeholder="Describe the issue *"
        value={formData.description}
        onChange={handleInputChange}
        rows={3}
        className={`w-full px-3 py-3 border rounded-md text-sm ${
          errors.description && "border-red-400"
        }`}
      />
      {errors.description && (
        <p className="text-xs text-red-500">{errors.description}</p>
      )}

      {/* Location */}
      <input
        name="location"
        placeholder="Location (optional)"
        value={formData.location}
        onChange={handleInputChange}
        className="w-full px-3 py-3 border rounded-md text-sm"
      />

      {/* Urgency */}
      <div className="grid grid-cols-3 gap-2">
        {["low", "medium", "high"].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setFormData((p) => ({ ...p, urgency: level }))}
            className={`px-3 py-2 rounded-md border text-sm 
              ${
                formData.urgency === level
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white border-gray-300"
              }`}
          >
            {level.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Upload */}
      <label className="flex flex-col items-center justify-center py-4 border rounded-md cursor-pointer bg-gray-50 hover:bg-gray-100 text-sm">
        <Camera className="text-gray-500" />
        Upload Images (max 3)
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </label>

      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {images.map((img, i) => (
            <div key={i} className="relative">
              <img
                src={img.preview}
                className="rounded-md w-full h-20 object-cover"
              />
              <button
                onClick={() => removeImage(i)}
                className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-md py-3 font-semibold flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
        ) : (
          <>
            <Send size={18} /> Submit Complaint
          </>
        )}
      </button>
    </div>
  );
};

export default RaiseComplaintModal;
