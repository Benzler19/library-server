// Models/base/room.service.js
const { CaseModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getCaseBy = (data, connection) => CaseModel.getCaseBy(data, connection)
Task.getCaseById = (data, connection) => CaseModel.getCaseById(data, connection)
Task.insertCase = (data, connection) => CaseModel.insertCase(data, connection)
Task.updateCaseById = (data, connection) => CaseModel.updateCaseById(data, connection)
Task.deleteCaseById = (data, connection) => CaseModel.deleteCaseById(data, connection)
module.exports = Task
