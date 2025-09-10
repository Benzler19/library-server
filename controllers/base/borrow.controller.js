const { BorrowService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getBorrowBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowService.getBorrowBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getBorrowById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowService.getBorrowById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getReportBorrowBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowService.getReportBorrowBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})


Task.getBorrowByMemberId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowService.getBorrowByMemberId(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateBorrowById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BorrowService.updateBorrowById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertBorrow = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BorrowService.insertBorrow(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteBorrowById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BorrowService.deleteBorrowById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.getBorrowLateBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BorrowService.getBorrowLateBy(req.body, connection)
        
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateCheckPlayById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await BorrowService.updateCheckPlayById(req.body, connection)
        
        success(result)
    } catch (err) {
        error(err)
    }
})


module.exports = Task