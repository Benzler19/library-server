const { CategoryService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getCategoryBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CategoryService.getCategoryBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCategoryById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CategoryService.getCategoryById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getPermissionCategoryBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CategoryService.getPermissionCategoryBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateCategoryById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CategoryService.updateCategoryById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.updatePermissionBookBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CategoryService.updatePermissionBookBy(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertCategory = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CategoryService.insertCategory(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteCategoryById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CategoryService.deleteCategoryById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task