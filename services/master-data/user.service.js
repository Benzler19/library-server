// services/base/building.service.js
const { UserModel, PermissionModel, LogLoginModel } = require("../../models")
const APP_CONFIG = require("../../configs/app")
const jwt = require("jsonwebtoken")

const Task = function (task) {
  this.task = task.task
}
Task.generateMemberLastCode = async (data, connection) => UserModel.generateMemberLastCode(data, connection)
Task.checkLogin = async (data, connection) => {
  let result = await UserModel.checkLogin(data, connection)
  const { user_id, role_id } = result.data[0]
  if(result.require){
    let log_login = await LogLoginModel.insertLogLogin({
      user_table_uuid: user_id
    }, connection)
  }
  const permissions = await PermissionModel.getPermissionBy({ role_id }, connection)
  if (permissions.require) {
    result.x_access_token = jwt.sign({ user_id }, APP_CONFIG.secret, { expiresIn: 86400 })
    result.permissions_token = jwt.sign({ permissions: permissions.data }, APP_CONFIG.secret, { expiresIn: 86400 })
  }
  return result
}
Task.getUserBy = (data, connection) => UserModel.getUserBy(data, connection)
Task.getStuuserBy = (data, connection) => UserModel.getStuuserBy(data, connection)
Task.getUserById = (data, connection) => UserModel.getUserById(data, connection)
Task.insertUser = (data, connection) => UserModel.insertUser(data, connection)
Task.classPromotation = (data, connection) => UserModel.classPromotation(data, connection)
Task.updateUserById = (data, connection) => UserModel.updateUserById(data, connection)
Task.deleteUserById = (data, connection) => UserModel.deleteUserById(data, connection)
Task.updateEnddateById = (data, connection) => UserModel.updateEnddateById(data, connection)
Task.getUserMemberBy = (data, connection) => UserModel.getUserMemberBy(data, connection)
Task.getCountMemberBy = (data, connection) => UserModel.getCountMemberBy(data, connection)
Task.getCountMemberByClasses = (data, connection) => UserModel.getCountMemberByClasses(data, connection)
Task.getUserMemberBy = (data, connection) => UserModel.getUserMemberBy(data, connection)


module.exports = Task
