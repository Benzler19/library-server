const { StudentService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getStudentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getStudentBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getStudentUpClassBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getStudentUpClassBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getStudentById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getStudentById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateStudentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.updateStudentById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertStudent = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.insertStudent(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteStudentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.deleteStudentById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task