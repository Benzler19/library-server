const { SubcaseService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getSubcaseBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubcaseService.getSubcaseBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getSubcaseByGroup = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubcaseService.getSubcaseByGroup(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getSubcaseById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubcaseService.getSubcaseById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateSubcaseById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SubcaseService.updateSubcaseById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertSubcase = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SubcaseService.insertSubcase(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteSubcaseById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SubcaseService.deleteSubcaseById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task