const { BorrowBookService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getBorrowBookBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowBookService.getBorrowBookBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.insertBorrowBook = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowBookService.insertBorrowBook(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateBorrowBookById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowBookService.updateBorrowBookById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.deleteBorrowBookById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BorrowBookService.deleteBorrowBookById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.getBorrowBookById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowBookService.getBorrowBookById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getBorrowBookByYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowBookService.getBorrowBookByYear(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCountBorrowByCategory = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BorrowBookService.getCountBorrowByCategory(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task