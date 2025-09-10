const { LogLoginModel } = require('../../models');

module.exports = {
    BookService: require('./book.service'),
    CategoryService: require('./category.service'),
    BorrowService: require('./borrow.service'),
    ChargeService: require('./charge.service'),
    MemberService: require('./member.service'),
    AttachmentService: require('./attachment.service'),
    BorrowBookService: require('./borrow-book.service'),
    ElearningService: require('./e-learning.service'),
    UploadService: require('./upload.service'),
    LogLoginService: require('./log-login.service'),
    CaseService: require('./case.service'),
    SubcaseService: require('./subcase.service'),
    FeeService: require('./fee.service'),
    StudentService: require('./student.service'),
    ReportService: require('./report.service'),
    DoorService: require('./door.service'),
}
