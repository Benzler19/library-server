const multer = require("multer");
const fs = require('fs');

// Create uploads folder if it doesn't exist
const folderName = 'uploads';

fs.mkdir(folderName, { recursive: true }, (err) => {
  if (err) throw err;
  console.log('Folder created successfully.');
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = decodeURIComponent(file.originalname); // ถอดรหัส
    cb(null, uniqueSuffix);
  },
});

const upload = multer({ storage: storage }).array("file", 6);

module.exports = { upload };
