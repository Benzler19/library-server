const { ChargeService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getChargeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ChargeService.getChargeBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getChargeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ChargeService.getChargeById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateChargeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ChargeService.updateChargeById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertCharge = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ChargeService.insertCharge(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteChargeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ChargeService.deleteChargeById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task