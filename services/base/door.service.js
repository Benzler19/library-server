// Models/base/room.service.js
const { DoorModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getDoorFirstBy = (data, connection) => DoorModel.getDoorFirstBy(data, connection)
Task.getDoorLastBy = (data, connection) => DoorModel.getDoorLastBy(data, connection)
Task.getDoorFirstInBy = (data, connection) => DoorModel.getDoorFirstInBy(data, connection)
Task.getDoorFirstOpenBy = (data, connection) => DoorModel.getDoorFirstOpenBy(data, connection)
Task.getPersPerson = (data, connection) => DoorModel.getPersPerson(data, connection)
Task.getPersPersonByDateRange = (data, connection) => DoorModel.getPersPersonByDateRange(data, connection)
Task.getPersPersonLatestBy = (data, connection) => DoorModel.getPersPersonLatestBy(data, connection)

module.exports = Task
