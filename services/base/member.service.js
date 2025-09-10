// Models/base/room.service.js
const { MemberModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getMemberBy = (data, connection) => MemberModel.getMemberBy(data, connection)
Task.getMemberById = (data, connection) => MemberModel.getMemberById(data, connection)
Task.insertMember = (data, connection) => MemberModel.insertMember(data, connection)
Task.updateMemberById = (data, connection) => MemberModel.updateMemberById(data, connection)
Task.deleteMemberById = (data, connection) => MemberModel.deleteMemberById(data, connection)
Task.updateEnddateById = (data, connection) => MemberModel.updateEnddateById(data, connection)
module.exports = Task
