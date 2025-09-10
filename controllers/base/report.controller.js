const { BookService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getReportClassBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getReportClassBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getReportStudentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getReportStudentBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getReportMemberBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getReportMemberBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})


module.exports = Task