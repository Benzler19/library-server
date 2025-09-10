const { MemberService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getMemberBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MemberService.getMemberBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getMemberById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MemberService.getMemberById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.updateMemberById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MemberService.updateMemberById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertMember = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MemberService.insertMember(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteMemberById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MemberService.deleteMemberById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.updateEnddateById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MemberService.updateEnddateById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task