const { LogLoginService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getLogLoginBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LogLoginService.getLogLoginBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.insertLogLogin = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await LogLoginService.insertLogLogin(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task