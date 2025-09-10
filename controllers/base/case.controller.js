const { CaseService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getCaseBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CaseService.getCaseBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCaseById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CaseService.getCaseById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateCaseById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CaseService.updateCaseById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertCase = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CaseService.insertCase(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteCaseById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CaseService.deleteCaseById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task