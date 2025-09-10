const { ElearningService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getElearningBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ElearningService.getElearningBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getElearningById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ElearningService.getElearningById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateElearningById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ElearningService.updateElearningById(req.body, connection, req, res)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertElearning = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ElearningService.insertElearning(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteElearningById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ElearningService.deleteElearningById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task