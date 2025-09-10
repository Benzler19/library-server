const { LogLoginService } = require('../../services');

module.exports = {
    BookController:require('./book.controller'),
    CategoryController:require('./category.controller'),
    BorrowController:require('./borrow.controller'),
    ChargeController:require('./charge.controller'),
    MemberController:require('./member.controller'),
    AttachmentController:require('./attachment.controller'),
    BorrowBookController:require('./borrow-book.controller'),
    ElearningController:require('./e-learning.controller'),
    UploadController:require('./upload.controller'),
    LogLoginController:require('./log-login.controller'),
    CaseController:require('./case.controller'),
    SubcaseController:require('./subcase.controller'),
    StudentController:require('./student.controller'),
    ReportController:require('./report.controller'),
    DoorController:require('./door.controller'),
    FeeController:require('./fee.controller'),
}

