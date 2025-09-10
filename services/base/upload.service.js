const { upload } = require("../../utils/uploads/upload-file");
const multer = require("multer");

const Task = function (task) {
  this.task = task.task;
};

Task.insertUpload = (req, res) => {
  upload(req, res, err => {
    if (err instanceof multer.MulterError) {
      return res.status(500).json({ error: "A Multer error occurred." });
    } else if (err) {
      return res.status(500).json({ error: "An unknown error occurred." });
    }
  });
};

module.exports = Task;
