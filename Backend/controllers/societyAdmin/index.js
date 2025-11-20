module.exports = {
  ...require("./society.controller"),
  ...require("./profile.controller"),
  ...require("./notice.controller"),
  ...require("./poll.controller"),
  ...require("./directory.resident.controller"),
  ...require("./directory.guard.controller"),
  ...require("./directory.visitor.controller"),
  ...require("./complaint.controller"),
};
