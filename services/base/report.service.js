// Models/base/room.service.js
const { BookModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getReportClassBy = (data, connection) => BookModel.getReportClassBy(data, connection)
Task.getReportStudentBy = (data, connection) => BookModel.getReportStudentBy(data, connection)
Task.getReportMemberBy = (data, connection) => BookModel.getReportMemberBy(data, connection)
module.exports = Task
