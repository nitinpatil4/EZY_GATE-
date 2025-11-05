import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { publishPoll, getPolls } from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
const PollsSurveys = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [expiresAt, setExpiresAt] = useState("");
  const dispatch = useDispatch();
  const { polls, loading, error } = useSelector((state) => state.societyAdmin);

  useEffect(() => {
    dispatch(getPolls());
  }, [dispatch]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const removeOption = (index) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const pollData = {
      question,
      options: options
        .filter((opt) => opt.trim() !== "")
        .map((opt) => ({ text: opt })),
      expiresAt,
    };
    const resultAction = await dispatch(publishPoll(pollData));
    if (publishPoll.fulfilled.match(resultAction)) {
      setIsModalOpen(false);
      setQuestion("");
      setOptions(["", ""]);
      setExpiresAt("");
      dispatch(getPolls());
    }
  };

  const sortedPolls = Array.isArray(polls)
    ? [...polls].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : [];

  return (
    <SocietyAdminLayout>
      <div className="flex">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8 flex-grow">
          <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-6 md:p-8">
            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-800">Polls</h1>
            <p className="text-gray-600 mt-2">
              Manage community polls and track responses.
            </p>

            {/* Enhanced Recent Polls */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-gray-800">All Polls</h2>
              {loading && (
                <p className="text-blue-500 mt-4">Loading polls...</p>
              )}
              {error && <p className="text-red-500 mt-4">{error}</p>}
              {!loading && !error && sortedPolls.length === 0 && (
                <p className="text-gray-500 mt-4">No polls found.</p>
              )}
              <div className="mt-4 space-y-5">
                {sortedPolls.map(
                  (poll) =>
                    poll && (
                      <div
                        key={poll._id}
                        className="p-5 bg-gray-50 rounded-lg border shadow-sm"
                      >
                        <h3 className="font-medium text-gray-800">
                          {poll.question}
                        </h3>
                        <ul className="mt-2 space-y-2">
                          {poll.options.map((option, index) => (
                            <li
                              key={index}
                              className="flex justify-between items-center"
                            >
                              <span>{option.text}</span>
                              <span>{option.votes} Votes</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
              >
                Create Poll
              </button>
            </div>
          </div>
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Create a New Poll</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label
                    htmlFor="question"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Poll Question
                  </label>
                  <input
                    type="text"
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700">
                    Options
                  </label>
                  {options.map((option, index) => (
                    <div key={index} className="flex items-center mt-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) =>
                          handleOptionChange(index, e.target.value)
                        }
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => removeOption(index)}
                        className="ml-2 text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addOption}
                    className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    + Add Option
                  </button>
                </div>
                <div className="mb-6">
                  <label
                    htmlFor="expiresAt"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Expiration Date (Optional)
                  </label>
                  <input
                    type="date"
                    id="expiresAt"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <div className="flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                  >
                    {loading ? "Publishing..." : "Publish Poll"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </SocietyAdminLayout>
  );
};

export default PollsSurveys;
