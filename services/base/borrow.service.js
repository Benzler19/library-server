// Models/base/room.service.js
const { BorrowModel,AttachmentModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getBorrowBy = (data, connection) => BorrowModel.getBorrowBy(data, connection)
Task.getReportBorrowBy = (data, connection) => BorrowModel.getReportBorrowBy(data, connection)
Task.getBorrowById = (data, connection) => BorrowModel.getBorrowById(data, connection)
Task.getBorrowByMemberId = (data, connection) => BorrowModel.getBorrowByMemberId(data, connection)
Task.insertBorrow = (data, connection) => BorrowModel.insertBorrow(data, connection)
Task.updateBorrowById = (data, connection) => BorrowModel.updateBorrowById(data, connection)
Task.deleteBorrowById = (data, connection) => BorrowModel.deleteBorrowById(data, connection)
Task.getBorrowLateBy = (data, connection) => BorrowModel.getBorrowLateBy(data, connection)
Task.updateCheckPlayById = async(data, connection) => {
  await BorrowModel.updateCheckPlayById(data, connection)
  const dataAttachment = {
    ref_id : data.borrow_table_uuid,
    attachment: [{
      base64: data.imgPlay
    } ]
  }
  // const attachment = await AttachmentModel.getAttachmentByRefId({ref_id: data.borrow_table_uuid},connection)
  await AttachmentModel.deleteAttachmentBy({ref_id : data.borrow_table_uuid},connection)
  await AttachmentModel.insertAttachment(dataAttachment,connection)
}
module.exports = Task
