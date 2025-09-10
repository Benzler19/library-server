const { authJwt } = require("../../middlewares")

const { UserController } = require('../../controllers')

module.exports = function (app) {
    app.post("/user/generateMemberLastCode", authJwt.verifyToken, UserController.generateMemberLastCode)
    app.post('/user/checkLogin', UserController.checkLogin)
    app.post('/user/checkUser', authJwt.verifyToken, UserController.checkUser)
    app.post('/user/getUserBy', authJwt.verifyToken, UserController.getUserBy)
    app.post('/user/getStuuserBy', UserController.getStuuserBy)
    app.post('/user/classPromotation', UserController.classPromotation)
    app.post('/user/getUserById', authJwt.verifyToken, UserController.getUserById)
    app.post('/user/insertUser', authJwt.verifyToken, UserController.insertUser)
    app.post('/user/updateUserById', authJwt.verifyToken, UserController.updateUserById)
    app.post('/user/deleteUserById', authJwt.verifyToken, UserController.deleteUserById)
    app.post('/user/updateEnddateById', authJwt.verifyToken, UserController.updateEnddateById)
    app.post('/user/getUserMemberBy', authJwt.verifyToken, UserController.getUserMemberBy)
    app.post('/user/getCountMemberBy', authJwt.verifyToken, UserController.getCountMemberBy)
    app.post('/user/getCountMemberByClasses', authJwt.verifyToken, UserController.getCountMemberByClasses)
    app.post('/user/getUserMemberBy', authJwt.verifyToken, UserController.getUserMemberBy)
    
}