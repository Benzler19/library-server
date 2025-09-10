// Models/base/room.service.js
const { SubcaseModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSubcaseBy = (data, connection) => SubcaseModel.getSubcaseBy(data, connection)
Task.getSubcaseByGroup = (data, connection) => SubcaseModel.getSubcaseByGroup(data, connection)
Task.getSubcaseById = (data, connection) => SubcaseModel.getSubcaseById(data, connection)
Task.insertSubcase = (data, connection) => SubcaseModel.insertSubcase(data, connection)
Task.updateSubcaseById = (data, connection) => SubcaseModel.updateSubcaseById(data, connection)
Task.deleteSubcaseById = (data, connection) => SubcaseModel.deleteSubcaseById(data, connection)
module.exports = Task
