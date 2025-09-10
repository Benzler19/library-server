const { authJwt } = require("../../middlewares")
const { upload } = require("../../utils/uploads/upload-file")
const express = require('express');
const app = express();
const fs = require("fs")
const {
  BookController,
  AttachmentController,
  CategoryController,
  BorrowController,
  ChargeController,
  MemberController,
  BorrowBookController,
  ElearningController,
  UploadController,
  LogLoginController,
  CaseController,
  SubcaseController,
  FeeController,
  StudentController,
  ReportController,
  DoorController,
} = require("../../controllers")

module.exports = function (app) {
  //Book
  app.post("/book/getBookBy", authJwt.verifyToken, BookController.getBookBy)
  app.post("/book/getSearchBookBy", authJwt.verifyToken, BookController.getSearchBookBy)
  app.post("/book/getBookNewBy", authJwt.verifyToken, BookController.getBookNewBy)
  app.post("/book/getHistoryBookBy", authJwt.verifyToken, BookController.getHistoryBookBy)
  app.post("/book/getHeaderBook", authJwt.verifyToken, BookController.getHeaderBook)
  app.post("/book/getBookById", authJwt.verifyToken, BookController.getBookById)
  app.post("/book/insertBook", authJwt.verifyToken, BookController.insertBook)
  app.post("/book/insertExcelbook", authJwt.verifyToken, BookController.insertExcelbook)
  app.post("/book/updateBookById", authJwt.verifyToken, BookController.updateBookById)
  app.post("/book/updateBookPermissionByType", authJwt.verifyToken, BookController.updateBookPermissionByType)
  app.post("/book/deleteBookById", authJwt.verifyToken, BookController.deleteBookById)
  app.post("/book/getBookCategoryBy", authJwt.verifyToken, BookController.getBookCategoryBy)
  app.post("/book/getBookImportBy", authJwt.verifyToken, BookController.getBookImportBy)
  app.post("/book/getBookLanguageImportBy", authJwt.verifyToken, BookController.getBookLanguageImportBy)
  app.post("/book/getBookTypeImportBy", authJwt.verifyToken, BookController.getBookTypeImportBy)
  app.post("/book/getBookReportBy", authJwt.verifyToken, BookController.getBookReportBy)
  app.post("/book/getReportCardBy", authJwt.verifyToken, BookController.getReportCardBy)
  app.post("/book/updateCatalogCardById", authJwt.verifyToken, BookController.updateCatalogCardById)
  app.post("/book/getCountBookBy", authJwt.verifyToken, BookController.getCountBookBy)
  app.post("/book/getCountBookImportBy", authJwt.verifyToken, BookController.getCountBookImportBy)
  app.post("/book/getImportBookByYear", authJwt.verifyToken, BookController.getImportBookByYear)
  app.post("/book/getCountBookByCategory", authJwt.verifyToken, BookController.getCountBookByCategory)

  //category
  app.post("/category/getBookBy", authJwt.verifyToken, CategoryController.getCategoryBy)
  app.post("/category/getCategoryById", authJwt.verifyToken, CategoryController.getCategoryById)
  app.post("/category/getPermissionCategoryBy", authJwt.verifyToken, CategoryController.getPermissionCategoryBy)
  app.post("/category/insertCategory", authJwt.verifyToken, CategoryController.insertCategory)
  app.post("/category/updateCategoryById", authJwt.verifyToken, CategoryController.updateCategoryById)
  app.post("/category/updatePermissionBookBy", authJwt.verifyToken, CategoryController.updatePermissionBookBy)
  app.post("/category/deleteCategoryById", authJwt.verifyToken, CategoryController.deleteCategoryById)

  //borrow
  app.post("/borrow/getBorrowBy", authJwt.verifyToken, BorrowController.getBorrowBy)
  app.post("/borrow/getReportBorrowBy", authJwt.verifyToken, BorrowController.getReportBorrowBy)
  app.post("/borrow/getBorrowById", authJwt.verifyToken, BorrowController.getBorrowById)
  app.post("/borrow/getBorrowByMemberId", authJwt.verifyToken, BorrowController.getBorrowByMemberId)
  app.post("/borrow/insertBorrow", authJwt.verifyToken, BorrowController.insertBorrow)
  app.post("/borrow/updateBorrowById", authJwt.verifyToken, BorrowController.updateBorrowById)
  app.post("/borrow/deleteBorrowById", authJwt.verifyToken, BorrowController.deleteBorrowById)
  app.post("/borrow/getBorrowLateBy", authJwt.verifyToken, BorrowController.getBorrowLateBy)
  app.post("/borrow/updateCheckPlayById", authJwt.verifyToken, BorrowController.updateCheckPlayById)

  //charge
  app.post("/charge/getChargeBy", authJwt.verifyToken, ChargeController.getChargeBy)
  app.post("/charge/getChargeById", authJwt.verifyToken, ChargeController.getChargeById)
  app.post("/charge/insertCharge", authJwt.verifyToken, ChargeController.insertCharge)
  app.post("/charge/updateChargeById", authJwt.verifyToken, ChargeController.updateChargeById)
  app.post("/charge/deleteChargeById", authJwt.verifyToken, ChargeController.deleteChargeById)

  //member
  app.post("/member/getMemberBy", authJwt.verifyToken, MemberController.getMemberBy)
  app.post("/member/getMemberById", authJwt.verifyToken, MemberController.getMemberById)
  app.post("/member/insertMember", authJwt.verifyToken, MemberController.insertMember)
  app.post("/member/updateMemberById", authJwt.verifyToken, MemberController.updateMemberById)
  app.post("/member/deleteMemberById", authJwt.verifyToken, MemberController.deleteMemberById)


  app.post("/attachment/getAttachmentBy", authJwt.verifyToken, AttachmentController.getAttachmentBy)
  app.post("/attachment/getAttachmentById", authJwt.verifyToken, AttachmentController.getAttachmentById)
  app.post("/attachment/getAttachmentByRefId", authJwt.verifyToken, AttachmentController.getAttachmentByRefId)
  app.post("/attachment/insertAttachment", authJwt.verifyToken, AttachmentController.insertAttachment)
  app.post("/attachment/updateAttachmentById", authJwt.verifyToken, AttachmentController.updateAttachmentById)
  app.post("/attachment/updateAttachmentByRefId", authJwt.verifyToken, AttachmentController.updateAttachmentByRefId)
  app.post("/attachment/deleteAttachmentById", authJwt.verifyToken, AttachmentController.deleteAttachmentById)

  //e-learning
  app.post("/e-learning/getElearningBy", authJwt.verifyToken, ElearningController.getElearningBy)
  app.post("/e-learning/getElearningById", authJwt.verifyToken, ElearningController.getElearningById)
  app.post("/e-learning/insertElearning", authJwt.verifyToken, ElearningController.insertElearning)
  app.post("/e-learning/updateElearningById", authJwt.verifyToken, ElearningController.updateElearningById)
  app.post("/e-learning/deleteElearningById", authJwt.verifyToken, ElearningController.deleteElearningById)

  //case
  app.post("/case/getCaseBy", authJwt.verifyToken, CaseController.getCaseBy)
  app.post("/case/getCaseById", authJwt.verifyToken, CaseController.getCaseById)
  app.post("/case/insertCase", authJwt.verifyToken, CaseController.insertCase)
  app.post("/case/updateCaseById", authJwt.verifyToken, CaseController.updateCaseById)
  app.post("/case/deleteCaseById", authJwt.verifyToken, CaseController.deleteCaseById)

  //SubCase
  app.post("/subcase/getSubcaseBy", authJwt.verifyToken, SubcaseController.getSubcaseBy)
  app.post("/subcase/getSubcaseByGroup", SubcaseController.getSubcaseByGroup)
  app.post("/subcase/getSubcaseById", authJwt.verifyToken, SubcaseController.getSubcaseById)
  app.post("/subcase/insertSubcase", authJwt.verifyToken, SubcaseController.insertSubcase)
  app.post("/subcase/updateSubcaseById", authJwt.verifyToken, SubcaseController.updateSubcaseById)
  app.post("/subcase/deleteSubcaseById", authJwt.verifyToken, SubcaseController.deleteSubcaseById)
  app.post("/fee/getFeeBy", authJwt.verifyToken, FeeController.getFeeBy)
  app.post("/fee/insertFee", authJwt.verifyToken, FeeController.insertFee)

  //Student
  app.post("/student/getStudentBy", authJwt.verifyToken, StudentController.getStudentBy)
  app.post("/student/getStudentUpClassBy", authJwt.verifyToken, StudentController.getStudentUpClassBy)
  app.post("/student/getStudentById", authJwt.verifyToken, StudentController.getStudentById)
  app.post("/student/insertStudent", authJwt.verifyToken, StudentController.insertStudent)
  app.post("/student/updateStudentById", authJwt.verifyToken, StudentController.updateStudentById)
  app.post("/student/deleteStudentById", authJwt.verifyToken, StudentController.deleteStudentById)

  //Postgres
  app.post("/door/getDoorFirstBy", authJwt.verifyToken, DoorController.getDoorFirstBy)
  app.post("/door/getDoorLastBy", authJwt.verifyToken, DoorController.getDoorLastBy)
  app.post("/door/getDoorFirstInBy", authJwt.verifyToken, DoorController.getDoorFirstInBy)
  app.post("/door/getDoorFirstOpenBy", authJwt.verifyToken, DoorController.getDoorFirstOpenBy)
  app.post("/door/getPersPerson", DoorController.getPersPerson)
  app.post("/door/getPersPersonByDateRange", DoorController.getPersPersonByDateRange)
  app.post("/door/getPersPersonLatestBy", DoorController.getPersPersonLatestBy)
  
  //Report
  app.post("/report/getReportClassBy", authJwt.verifyToken, ReportController.getReportClassBy)
  app.post("/report/getReportMemberBy", authJwt.verifyToken, ReportController.getReportMemberBy)
  app.post("/report/getReportStudentBy", authJwt.verifyToken, ReportController.getReportStudentBy)

  app.post("/upload/insertUpload", UploadController.insertUpload)

  // app.post("/upload/insertUpload", upload, function (req, res) {
  //   console.log('req.body :>> ', req);
  //   res.json({
  //     require: true,
  //     message: "Files uploaded successfully",
  //   })
  // })
  app.post("/borrow-book/getBorrowBookBy", authJwt.verifyToken, BorrowBookController.getBorrowBookBy)
  app.post("/borrow-book/insertBorrowBook", authJwt.verifyToken, BorrowBookController.insertBorrowBook)
  app.post("/borrow-book/deleteBorrowBookById", authJwt.verifyToken, BorrowBookController.deleteBorrowBookById)
  app.post("/borrow-book/updateBorrowBookById", authJwt.verifyToken, BorrowBookController.updateBorrowBookById)
  app.post("/borrow-book/getBorrowBookById", authJwt.verifyToken, BorrowBookController.getBorrowBookById)
  app.post("/borrow-book/getBorrowBookByYear", authJwt.verifyToken, BorrowBookController.getBorrowBookByYear)
  app.post("/borrow-book/getCountBorrowByCategory", authJwt.verifyToken, BorrowBookController.getCountBorrowByCategory)

  app.post("/log-login/getLogLoginBy", authJwt.verifyToken, LogLoginController.getLogLoginBy)
  app.post("/log-login/insertLogLogin", authJwt.verifyToken, LogLoginController.insertLogLogin)

  app.get("/upload/getUpload/:name", function (req, res) {
    const name = req.params.name;
    const videoPath = "./uploads/" + name;
    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunkSize = end - start + 1;
      const file = fs.createReadStream(videoPath, { start, end });
      const head = {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': 'video/mp4',
      };

      res.writeHead(206, head);
      file.pipe(res);
    } else {
      const head = {
        'Content-Length': fileSize,
        'Content-Type': 'video/mp4',
      };

      res.writeHead(200, head);
      fs.createReadStream(videoPath).pipe(res);
    }
  });

}
