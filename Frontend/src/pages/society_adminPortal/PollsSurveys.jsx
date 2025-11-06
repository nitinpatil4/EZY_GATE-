import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { publishPoll, getPolls } from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import {
  BarChart3,
  Plus,
  X,
  Calendar,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";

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

  const totalVotes = sortedPolls.reduce(
    (acc, poll) =>
      acc +
      (poll?.options?.reduce((sum, opt) => sum + (opt.votes || 0), 0) || 0),
    0
  );

  const getMaxVotes = (poll) => {
    if (!poll?.options) return 0;
    return Math.max(...poll.options.map((opt) => opt.votes || 0));
  };

  const getVotePercentage = (votes, poll) => {
    const total = poll.options.reduce((sum, opt) => sum + (opt.votes || 0), 0);
    return total > 0 ? ((votes / total) * 100).toFixed(1) : 0;
  };

  return (
    <SocietyAdminLayout>
      <div className="flex">
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 py-8 flex-grow">
          <div className="w-full max-w-7xl">
            {/* Header Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      Polls & Surveys
                    </h1>
                  </div>
                  <p className="text-gray-600 text-lg">
                    Engage your community and gather valuable insights
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Create New Poll
                </button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">
                        Total Polls
                      </p>
                      <p className="text-3xl font-bold text-blue-900 mt-1">
                        {sortedPolls.length}
                      </p>
                    </div>
                    <div className="p-3 bg-blue-200 rounded-lg">
                      <BarChart3 className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-600 text-sm font-medium">
                        Total Votes
                      </p>
                      <p className="text-3xl font-bold text-purple-900 mt-1">
                        {totalVotes}
                      </p>
                    </div>
                    <div className="p-3 bg-purple-200 rounded-lg">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-5 border border-indigo-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-indigo-600 text-sm font-medium">
                        Avg Votes/Poll
                      </p>
                      <p className="text-3xl font-bold text-indigo-900 mt-1">
                        {sortedPolls.length > 0
                          ? Math.round(totalVotes / sortedPolls.length)
                          : 0}
                      </p>
                    </div>
                    <div className="p-3 bg-indigo-200 rounded-lg">
                      <TrendingUp className="w-6 h-6 text-indigo-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Polls List */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-blue-600" />
                All Active Polls
              </h2>

              {loading && (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
                  {error}
                </div>
              )}

              {!loading && !error && sortedPolls.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-10 h-10 text-gray-400" />
                  </div>
                  <p className="text-gray-500 text-lg">
                    No polls yet. Create your first poll to get started!
                  </p>
                </div>
              )}

              <div className="space-y-6">
                {sortedPolls.map(
                  (poll) =>
                    poll && (
                      <div
                        key={poll._id}
                        className="bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                      >
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <h3 className="text-xl font-semibold text-gray-800 flex-1">
                              {poll.question}
                            </h3>
                            {poll.expiresAt && (
                              <div className="flex items-center gap-1 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                <Calendar className="w-4 h-4" />
                                Expires:{" "}
                                {new Date(poll.expiresAt).toLocaleDateString()}
                              </div>
                            )}
                          </div>

                          <div className="space-y-3">
                            {poll.options.map((option, index) => {
                              const percentage = getVotePercentage(
                                option.votes,
                                poll
                              );
                              const isWinning =
                                option.votes === getMaxVotes(poll) &&
                                option.votes > 0;

                              return (
                                <div key={index} className="relative">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-700 font-medium flex items-center gap-2">
                                      {isWinning && (
                                        <TrendingUp className="w-4 h-4 text-green-600" />
                                      )}
                                      {option.text}
                                    </span>
                                    <span className="text-sm font-semibold text-gray-600">
                                      {option.votes} votes ({percentage}%)
                                    </span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                    <div
                                      className={`h-full rounded-full transition-all duration-500 ${
                                        isWinning
                                          ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                          : "bg-gradient-to-r from-blue-500 to-indigo-500"
                                      }`}
                                      style={{ width: `${percentage}%` }}
                                    ></div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
                            <span>
                              Created:{" "}
                              {new Date(poll.createdAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {poll.options.reduce(
                                (sum, opt) => sum + (opt.votes || 0),
                                0
                              )}{" "}
                              total votes
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg transform transition-all">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Plus className="w-6 h-6" />
                    Create New Poll
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-5">
                  <label
                    htmlFor="question"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Poll Question
                  </label>
                  <input
                    type="text"
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="What would you like to ask?"
                  />
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Options
                  </label>
                  <div className="space-y-3">
                    {options.map((option, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={option}
                          onChange={(e) =>
                            handleOptionChange(index, e.target.value)
                          }
                          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          placeholder={`Option ${index + 1}`}
                        />
                        {options.length > 2 && (
                          <button
                            type="button"
                            onClick={() => removeOption(index)}
                            className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={addOption}
                    className="mt-3 text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" />
                    Add Another Option
                  </button>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="expiresAt"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Expiration Date (Optional)
                  </label>
                  <input
                    type="date"
                    id="expiresAt"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all"
                  >
                    {loading ? "Publishing..." : "Publish Poll"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SocietyAdminLayout>
  );
};

export default PollsSurveys;
