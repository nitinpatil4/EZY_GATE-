import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { publishPoll, getPolls } from "../../features/SocietyAdminSlice";
import SocietyAdminLayout from "../../layout/SocietyAdminLayout";
import {
  BarChart3,
  Plus,
  X,
  CalendarClock,
  Users2,
  Crown,
  CircleCheckBig,
  TrendingUp,
  Filter,
  Search,
} from "lucide-react";

const PollsSurveys = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [expiresAt, setExpiresAt] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [societyName, setSocietyName] = useState("");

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

  const addOption = () => setOptions([...options, ""]);
  const removeOption = (index) =>
    setOptions(options.filter((_, i) => i !== index));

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

  // Filter polls based on search and status
  const filteredPolls = sortedPolls.filter((poll) => {
    if (!poll || !poll.question) {
      return false;
    }
    const matchesSearch = poll.question
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (selectedStatus === "all") return matchesSearch;

    const now = new Date();
    const isExpired = poll.expiresAt && new Date(poll.expiresAt) < now;

    if (selectedStatus === "active") return matchesSearch && !isExpired;
    if (selectedStatus === "expired") return matchesSearch && isExpired;

    return matchesSearch;
  });

  const totalVotes = sortedPolls.reduce(
    (acc, poll) =>
      acc + (poll?.options?.reduce((s, o) => s + (o.votes || 0), 0) || 0),
    0
  );

  const activePolls = sortedPolls.filter((poll) => {
    if (!poll) {
      return false;
    }
    const now = new Date();
    return !poll.expiresAt || new Date(poll.expiresAt) >= now;
  });

  const getMaxVotes = (p) => Math.max(...p.options.map((o) => o.votes || 0));
  const percentage = (votes, poll) => {
    const total = poll.options.reduce((s, o) => s + (o.votes || 0), 0);
    return total ? ((votes / total) * 100).toFixed(1) : 0;
  };

  const isPollExpired = (poll) => {
    if (!poll.expiresAt) return false;
    return new Date(poll.expiresAt) < new Date();
  };

  if (loading && polls.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading polls...</p>
        </div>
      </div>
    );
  }

  return (
    <SocietyAdminLayout>
      <div className="flex min-h-screen bg-gray-50">
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Polls & Surveys
                </h1>
                <p className="text-gray-600 mt-1">{societyName}</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition flex items-center gap-2"
              >
                <Plus size={18} />
                Create Poll
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Total Polls</div>
                <div className="text-2xl font-bold text-gray-900">
                  {sortedPolls.length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Active Polls</div>
                <div className="text-2xl font-bold text-blue-600">
                  {activePolls.length}
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-4">
                <div className="text-sm text-gray-600">Total Votes</div>
                <div className="text-2xl font-bold text-green-600">
                  {totalVotes}
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search polls..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Status Filter */}
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Polls</option>
                  <option value="active">Active</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 mb-6">
                {error}
              </div>
            )}

            {/* Polls List */}
            <div className="space-y-4">
              {filteredPolls.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <p className="text-gray-500">No polls found</p>
                </div>
              ) : (
                filteredPolls.map((poll) => {
                  const isExpired = isPollExpired(poll);
                  const totalPollVotes = poll.options.reduce(
                    (s, o) => s + (o.votes || 0),
                    0
                  );

                  return (
                    <div
                      key={poll._id}
                      className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6"
                    >
                      <div className="flex flex-col gap-4">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                              {poll.question}
                            </h3>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded border ${
                                  isExpired
                                    ? "bg-gray-100 text-gray-800 border-gray-200"
                                    : "bg-green-100 text-green-800 border-green-200"
                                }`}
                              >
                                {isExpired ? "EXPIRED" : "ACTIVE"}
                              </span>
                              {poll.expiresAt && (
                                <span className="px-2 py-1 text-xs font-medium rounded border bg-blue-100 text-blue-800 border-blue-200 flex items-center gap-1">
                                  <CalendarClock className="w-3 h-3" />
                                  Expires:{" "}
                                  {new Date(
                                    poll.expiresAt
                                  ).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Options with Progress Bars */}
                        <div className="space-y-3">
                          {poll.options.map((opt, idx) => {
                            const isLeader =
                              opt.votes === getMaxVotes(poll) && opt.votes > 0;
                            const pct = percentage(opt.votes, poll);
                            return (
                              <div key={idx}>
                                <div className="flex justify-between text-sm mb-1">
                                  <span
                                    className={`font-medium flex items-center gap-1 ${
                                      isLeader
                                        ? "text-green-600"
                                        : "text-gray-700"
                                    }`}
                                  >
                                    {isLeader && (
                                      <Crown
                                        size={15}
                                        className="text-yellow-500"
                                      />
                                    )}
                                    {opt.text}
                                  </span>
                                  <span className="font-semibold text-gray-600">
                                    {opt.votes} votes • {pct}%
                                  </span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full transition-all rounded-full ${
                                      isLeader ? "bg-green-500" : "bg-blue-500"
                                    }`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Footer Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 pt-3 border-t">
                          <div>
                            <span className="font-medium">Created:</span>{" "}
                            {new Date(poll.createdAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users2 className="w-4 h-4" />
                            <span className="font-medium">
                              Total Votes:
                            </span>{" "}
                            {totalPollVotes}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Create Poll Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Create New Poll
                  </h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    type="button"
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Question */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Poll Question
                    </label>
                    <input
                      type="text"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="What would you like to ask?"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {/* Options */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Options
                    </label>
                    <div className="space-y-2">
                      {options.map((opt, index) => (
                        <div key={index} className="flex gap-2 items-center">
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) =>
                              handleOptionChange(index, e.target.value)
                            }
                            placeholder={`Option ${index + 1}`}
                            required
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          {options.length > 2 && (
                            <button
                              type="button"
                              onClick={() => removeOption(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X size={20} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={addOption}
                      className="mt-2 text-blue-600 text-sm font-medium flex items-center gap-1 hover:text-blue-700"
                    >
                      <Plus size={16} /> Add another option
                    </button>
                  </div>

                  {/* Expiration Date */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Expiration Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={expiresAt}
                      onChange={(e) => setExpiresAt(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Publishing..." : "Publish Poll"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </SocietyAdminLayout>
  );
};

export default PollsSurveys;
