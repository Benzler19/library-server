// Models/base/room.service.js
const { ChargeModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getChargeBy = (data, connection) => ChargeModel.getChargeBy(data, connection)
Task.getChargeById = (data, connection) => ChargeModel.getChargeById(data, connection)
Task.insertCharge = (data, connection) => ChargeModel.insertCharge(data, connection)
Task.updateChargeById = (data, connection) => ChargeModel.updateChargeById(data, connection)
Task.deleteChargeById = (data, connection) => ChargeModel.deleteChargeById(data, connection)
module.exports = Task
