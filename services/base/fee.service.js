// Models/base/room.service.js
const { FeeModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getFeeBy = (data, connection) => FeeModel.getFeeBy(data, connection)
Task.insertFee = (data, connection) => FeeModel.insertFee(data, connection)
module.exports = Task
