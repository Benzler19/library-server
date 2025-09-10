// Models/base/room.service.js
const { LogLoginModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getLogLoginBy = (data, connection) => LogLoginModel.getLogLoginBy(data, connection)
Task.insertLogLogin = (data, connection) => LogLoginModel.insertLogLogin(data, connection)
module.exports = Task
