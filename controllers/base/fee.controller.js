const { FeeService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getFeeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await FeeService.getFeeBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.insertFee = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await FeeService.insertFee(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task