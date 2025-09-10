// Models/base/room.service.js
const { BorrowBookModel, BorrowModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getBorrowBookBy = (data, connection) => BorrowBookModel.getBorrowBookBy(data, connection)
Task.insertBorrowBook = async (data, connection) => {
    const borrow = await BorrowModel.insertBorrow(data, connection)
    await BorrowBookModel.insertBorrowBook({
        borrow_table_uuid: borrow.data.insertId,
        book: data.book,
        quantity: data.quantity,
        status_borrow: data.status_borrow
    }, connection)
}
Task.deleteBorrowBookById = async (data, connection) => {
    await BorrowBookModel.deleteBorrowBookById(data, connection)
    await BorrowModel.deleteBorrowById(data, connection)
}

Task.updateBorrowBookById = async (data, connection) => {
    const borrow = await BorrowModel.updateBorrowById(data, connection)
    await BorrowBookModel.deleteBorrowBookById({borrow_table_uuid: data.borrow_table_uuid}, connection)
    await BorrowBookModel.insertBorrowBook({
        borrow_table_uuid: data.borrow_table_uuid,
        book: data.book,
        quantity: data.quantity
    }, connection)
}

Task.getBorrowBookById = (data, connection) => BorrowBookModel.getBorrowBookById(data, connection)
Task.getBorrowBookByYear = (data, connection) => BorrowBookModel.getBorrowBookByYear(data, connection)
Task.getCountBorrowByCategory = (data, connection) => BorrowBookModel.getCountBorrowByCategory(data, connection)

module.exports = Task