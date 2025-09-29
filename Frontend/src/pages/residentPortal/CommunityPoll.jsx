import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { viewPolls } from "../../features/ResidentSlice";
import { Button } from "lucide-react";

const CommunityPoll = () => {
  const dispatch = useDispatch();
  const { polls, loading, error } = useSelector((state) => state.resident);
  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    dispatch(viewPolls());
  }, [dispatch]);

  const handleOptionChange = (pollId, optionIndex) => {
    setSelectedOptions({
      ...selectedOptions,
      [pollId]: optionIndex,
    });
  };

  const handleVote = (pollId) => {
    const selectedOption = selectedOptions[pollId];
    if (selectedOption !== undefined) {
      // dispatch(voteOnPoll({ pollId, selectedOption }));
      console.log(`Voted for option ${selectedOption} on poll ${pollId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Community Polls
        </h1>

        {loading && <p className="text-blue-500">Loading polls...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && polls.length === 0 && (
          <p className="text-gray-500">No polls found.</p>
        )}

        <div className="space-y-6">
          {polls.map((poll) => (
            <div
              key={poll._id}
              className="p-6 border border-gray-200 rounded-lg shadow-sm"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                {poll.question}
              </h2>
              <div className="space-y-3">
                {poll.options.map((option, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name={`poll-${poll._id}`}
                        id={`poll-${poll._id}-option-${index}`}
                        onChange={() => handleOptionChange(poll._id, index)}
                        className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <label
                        htmlFor={`poll-${poll._id}-option-${index}`}
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        {option.text}
                      </label>
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {option.votes} Votes
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between items-center">
                <button
                  onClick={() => handleVote(poll._id)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Vote
                </button>
                {poll.expiresAt && (
                  <p className="text-sm text-gray-500">
                    Expires on: {new Date(poll.expiresAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityPoll;
