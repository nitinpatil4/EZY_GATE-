const Poll = require("../../models/poll.model");
const ResidentProfile = require("../../models/residentProfile.model");

const getPolls = async (req, res) => {
  const residentId = req.userId;

  try {
    const profile = await ResidentProfile.findOne({ resident: residentId });
    const polls = await Poll.find({ society: profile.society }).sort({
      date: -1,
    });

    if (!polls.length) {
      return res
        .status(404)
        .json({ success: false, message: "No polls found" });
    }

    res.status(200).json({ success: true, count: polls.length, polls });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Server error while fetching polls",
        error: error.message,
      });
  }
};

const votePoll = async (req, res) => {
  const { pollId } = req.params;
  const { selectedOption } = req.body;
  const residentId = req.userId;

  try {
    const poll = await Poll.findById(pollId);
    if (!poll)
      return res
        .status(404)
        .json({ success: false, message: "Poll not found" });

    if (poll.expiresAt && new Date() > poll.expiresAt) {
      return res
        .status(400)
        .json({ success: false, message: "Poll has expired" });
    }

    if (selectedOption < 0 || selectedOption >= poll.options.length) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid option selected" });
    }

    const existingVote = poll.responses.find(
      (r) => r.resident.toString() === residentId
    );
    if (existingVote)
      return res.status(400).json({ success: false, message: "Already voted" });

    poll.responses.push({ resident: residentId, selectedOption });
    poll.options[selectedOption].votes += 1;
    await poll.save();

    res.status(200).json({
      success: true,
      message: "Vote recorded",
      data: {
        pollId: poll._id,
        optionText: poll.options[selectedOption].text,
        totalVotes: poll.options[selectedOption].votes,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
  }
};

module.exports = { getPolls, votePoll };
