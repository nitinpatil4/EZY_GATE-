import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BarChart3,
  Clock,
  CheckCircle2,
  Users,
  Calendar,
  TrendingUp,
} from "lucide-react";
import ResidentSidebar from "./ResidentSidebar";
import { useNavigate } from "react-router";
import { getPolls, votePoll } from "../../features/ResidentSlice";

const CommunityPoll = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeRoute, setActiveRoute] = useState("");
  const [selectedPoll, setSelectedPoll] = useState(null);
  const navigate = useNavigate();

  const handleCardClick = (route) => {
    setActiveRoute(route);
    navigate(route);
  };

  const dispatch = useDispatch();
  const { polls, loading, error } = useSelector((state) => state.resident);
  console.log("Cp", polls);

  useEffect(() => {
    dispatch(getPolls());
  }, [dispatch]);

  const handleVote = (pollId, option) => {
    dispatch(votePoll({ pollId, option }));
  };

  const calculatePercentage = (optionVotes, totalVotes) => {
    if (totalVotes === 0) return 0;
    return Math.round((optionVotes / totalVotes) * 100);
  };

  const getTotalVotes = (poll) => {
    return poll.responses?.length || 0;
  };

  const getOptionVotes = (poll, optionText) => {
    if (!poll.responses || poll.responses.length === 0) return 0;
    return poll.responses.filter(
      (response) => response.selectedOption === optionText
    ).length;
  };

  const isPollExpired = (expiresAt) => {
    return new Date(expiresAt) < new Date();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getTimeRemaining = (expiresAt) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diff = expiry - now;

    if (diff < 0) return "Expired";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return "Expiring soon";
  };

  const sortedPolls = polls
    ? [...polls].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    : [];

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <ResidentSidebar
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          activeRoute={activeRoute}
          handleCardClick={handleCardClick}
        />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <ResidentSidebar
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        activeRoute={activeRoute}
        handleCardClick={handleCardClick}
      />

      <div
        className={`flex-1 transition-all duration-300 ${
          sidebarCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        <div className="p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <BarChart3 className="w-8 h-8 mr-3 text-blue-600" />
              Community Polls
            </h1>
            <p className="text-gray-600 mt-2">
              Vote on important community decisions and see what others think
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Polls</p>
                  <p className="text-3xl font-bold mt-1">
                    {polls?.length || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-6 h-6" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Active Polls</p>
                  <p className="text-3xl font-bold mt-1">
                    {polls?.filter((poll) => !isPollExpired(poll.expiresAt))
                      .length || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Your Votes</p>
                  <p className="text-3xl font-bold mt-1">0</p>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && (!polls || polls.length === 0) && (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No Polls Available
              </h3>
              <p className="text-gray-500">
                Check back later for community polls and surveys
              </p>
            </div>
          )}

          {/* Polls Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortedPolls?.map((poll) => {
              const totalVotes = getTotalVotes(poll);
              const expired = isPollExpired(poll.expiresAt);
              const hasVoted = false; // TODO: Check if user has voted

              return (
                <div
                  key={poll._id}
                  className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${
                    expired ? "opacity-75" : ""
                  }`}
                >
                  {/* Poll Header */}
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-800 flex-1 pr-4">
                        {poll.question}
                      </h3>
                      {expired ? (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          Expired
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full flex items-center">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Active
                        </span>
                      )}
                    </div>

                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <span className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {expired ? "Ended" : "Ends"}{" "}
                        {formatDate(poll.expiresAt)}
                      </span>
                    </div>

                    {!expired && (
                      <div className="mt-2 text-xs text-blue-600 font-medium">
                        {getTimeRemaining(poll.expiresAt)}
                      </div>
                    )}
                  </div>

                  {/* Poll Options */}
                  <div className="p-6 space-y-3">
                    {poll.options?.map((option, index) => {
                      const optionVotes = getOptionVotes(poll, option.text);
                      const percentage = calculatePercentage(
                        optionVotes,
                        totalVotes
                      );

                      return (
                        <div key={index} className="relative">
                          <button
                            onClick={() =>
                              !expired &&
                              !hasVoted &&
                              handleVote(poll._id, option.text)
                            }
                            disabled={expired || hasVoted}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                              expired || hasVoted
                                ? "cursor-default"
                                : "cursor-pointer hover:border-blue-500 hover:bg-blue-50"
                            } ${
                              hasVoted && selectedPoll === poll._id
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-800">
                                {option.text}
                              </span>
                              <span className="text-sm font-semibold text-gray-600">
                                {percentage}%
                              </span>
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  hasVoted && selectedPoll === poll._id
                                    ? "bg-blue-600"
                                    : "bg-blue-400"
                                }`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>

                            <div className="mt-1 text-xs text-gray-500">
                              {optionVotes}{" "}
                              {optionVotes === 1 ? "vote" : "votes"}
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Poll Footer */}
                  <div className="px-6 pb-6">
                    {hasVoted ? (
                      <div className="flex items-center text-green-600 text-sm">
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        You've voted on this poll
                      </div>
                    ) : expired ? (
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-2" />
                        This poll has ended
                      </div>
                    ) : (
                      <div className="flex items-center text-blue-600 text-sm">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Click an option to cast your vote
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPoll;
