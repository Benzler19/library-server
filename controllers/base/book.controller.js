const { BookService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getBookBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getSearchBookBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getSearchBookBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHeaderBook = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getHeaderBook(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getBookNewBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookNewBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getBookById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHistoryBookBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getHistoryBookBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateBookById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BookService.updateBookById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertBook = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BookService.insertBook(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertExcelbook = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BookService.insertExcelbook(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.updateBookPermissionByType = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BookService.updateBookPermissionByType(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteBookById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BookService.deleteBookById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.getBookCategoryBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookCategoryBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getBookImportBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookImportBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getBookLanguageImportBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookLanguageImportBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getBookTypeImportBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookTypeImportBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getBookReportBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getBookReportBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getReportCardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getReportCardBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateCatalogCardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BookService.updateCatalogCardById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.getCountBookBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getCountBookBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getCountBookImportBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getCountBookImportBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getImportBookByYear = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getImportBookByYear(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getCountBookByCategory = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BookService.getCountBookByCategory(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

module.exports = Task