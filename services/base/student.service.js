// services/base/building.service.js
const { StudentModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getStudentBy = (data, connection) => StudentModel.getStudentBy(data, connection)
Task.getStudentUpClassBy = (data, connection) => StudentModel.getStudentUpClassBy(data, connection)
Task.getStudentById = (data, connection) => StudentModel.getStudentById(data, connection)
Task.insertStudent = (data, connection) => StudentModel.insertStudent(data, connection)
Task.updateStudentById = (data, connection) => StudentModel.updateStudentById(data, connection)
Task.deleteStudentById = (data, connection) => StudentModel.deleteStudentById(data, connection)

module.exports = Task
