const { UploadService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.insertUpload = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await UploadService.insertUpload(req, res)
      success(result)       
    } catch (err) {
      console.error(err); 
      res.status(500).send("An error occurred while processing your request.");
    }
  });



module.exports = Task