const { DoorService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getDoorFirstBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getDoorFirstBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getDoorLastBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getDoorLastBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getDoorFirstInBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getDoorFirstInBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getDoorFirstOpenBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getDoorFirstOpenBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getPersPerson = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getPersPerson(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getPersPersonByDateRange = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getPersPersonByDateRange(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getPersPersonLatestBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DoorService.getPersPersonLatestBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task 