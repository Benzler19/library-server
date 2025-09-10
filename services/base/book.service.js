// Models/base/room.service.js
const { BookModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getBookBy = (data, connection) => BookModel.getBookBy(data, connection)
Task.getSearchBookBy = (data, connection) => BookModel.getSearchBookBy(data, connection)
Task.getBookNewBy = (data, connection) => BookModel.getBookNewBy(data, connection)
Task.getHistoryBookBy = (data, connection) => BookModel.getHistoryBookBy(data, connection)
Task.getBookById = (data, connection) => BookModel.getBookById(data, connection)
Task.getHeaderBook = (data, connection) => BookModel.getHeaderBook(data, connection)
Task.insertBook = (data, connection) => BookModel.insertBook(data, connection)
Task.insertExcelbook = (data, connection) => BookModel.insertExcelbook(data, connection)
Task.updateBookById = (data, connection) => BookModel.updateBookById(data, connection)
Task.updateBookPermissionByType = (data, connection) => BookModel.updateBookPermissionByType(data, connection)
Task.deleteBookById = (data, connection) => BookModel.deleteBookById(data, connection)
Task.getBookCategoryBy = (data, connection) => BookModel.getBookCategoryBy(data, connection)
Task.getBookImportBy = (data, connection) => BookModel.getBookImportBy(data, connection)
Task.getBookLanguageImportBy = (data, connection) => BookModel.getBookLanguageImportBy(data, connection)
Task.getBookTypeImportBy = (data, connection) => BookModel.getBookTypeImportBy(data, connection)
Task.getBookReportBy = (data, connection) => BookModel.getBookReportBy(data, connection)
Task.getReportCardBy = (data, connection) => BookModel.getReportCardBy(data, connection)
Task.updateCatalogCardById = (data, connection) => BookModel.updateCatalogCardById(data, connection)
Task.getCountBookBy = (data, connection) => BookModel.getCountBookBy(data, connection)
Task.getCountBookImportBy = (data, connection) => BookModel.getCountBookImportBy(data, connection)
Task.getImportBookByYear = (data, connection) => BookModel.getImportBookByYear(data, connection)
Task.getCountBookByCategory = (data, connection) => BookModel.getCountBookByCategory(data, connection)

module.exports = Task
