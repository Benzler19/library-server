// Models/base/e-learning.service.js
const { ElearningModel, AttachmentModel } = require("../../models")
const UploadService = require("../base/upload.service");

const Task = function (task) {
  this.task = task.task
}

Task.getElearningBy = (data, connection) => ElearningModel.getElearningBy(data, connection)
Task.getElearningById = (data, connection) => ElearningModel.getElearningById(data, connection)
Task.insertElearning = async (data, connection) => {
    const elearning = await ElearningModel.insertElearning(data, connection)
    data.ref_id = elearning.data.insertId
    await AttachmentModel.insertAttachment(data, connection)
    return elearning
}
Task.updateElearningById = async (data, connection, req, res) => {
  const elearningUpd = await ElearningModel.updateElearningById(data, connection)
  data.ref_id = elearningUpd.data.updateId  
  await AttachmentModel.deleteAttachmentById({ ref_id: data.e_learning_table_uuid }, connection);
  await AttachmentModel.insertAttachment(data, connection);
}
// Task.updateElearningById = (data, connection) => ElearningModel.updateElearningById(data, connection)
Task.deleteElearningById = (data, connection) => ElearningModel.deleteElearningById(data, connection)

module.exports = Task
