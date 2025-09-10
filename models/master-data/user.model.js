// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const saltRounds = 10
const bcrypt = require("bcrypt")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.generateMemberLastCode = function generateMemberLastCode(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT CONCAT(${connection.escape(data.code)}, LPAD(IFNULL(MAX(CAST(SUBSTRING(member_id, ${data.code.length} + 1, ${data.digit
      }) AS SIGNED)), 0) + 1, ${data.digit}, 0)) 
                AS last_code FROM tb_user 
                WHERE member_id LIKE ('${data.code}%') `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: "", require: false, err: err })
      } else {
        resolve({ data: res[0].last_code, require: true })
      }
    })
  })
}

Task.getUserBy = function getUserBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(data.params)
    let sql = `
        SELECT 
        tb1.user_id,
        tb1.username,
        tb1.prefix_id,
        tb1.firstname,
        tb1.lastname,
        tb1.is_active,
        tb1.member_id,
        tb2.role_name,
        CONCAT(tb1.firstname, ' ', tb1.lastname) AS student_name,
        tb1.user_status
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        WHERE 
         ${filters}
        ${sorter}
        ${pagination}
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true })
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_user WHERE  ${filters}`
          connection.query(sql, function (err, res_total) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else {
              resolve({ data: res, total: res_total[0].total, require: true })
            }
          })
        }
      }
    })
  })
}

// Task.classPromotation = function classPromotation(data, connection) {
//   return new Promise((resolve, reject) => {
//     let sql = `
//             DELETE FROM tb_user
//               WHERE classes IN (3, 6) AND user_status = 2;
//             UPDATE ${db['base']}.tb_user
//             SET 
//                 user_status = CASE
//                     WHEN classes IN (3, 6) THEN 2    
//                     ELSE user_status            
//                 END,
//                 classes = CASE
//                     WHEN classes IN (3, 6) THEN classes 
//                     ELSE classes + 1            
//                 END

//             WHERE classes IS NOT NULL;
//             `
//     connection.query(sql, (err, res) => {
//       if (err) {
//         reject({ data: [], require: false, err: err })
//       } else {
//         resolve({ data: res, require: true })
//       }
//     })
//   })
// }

Task.classPromotation = function classPromotation(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
UPDATE ${db['base']}.tb_user
SET 
    user_status = CASE
        WHEN classes IN (3, 6) THEN 2    
        ELSE user_status            
    END,
    classes = CASE
        WHEN classes IN (3, 6) THEN classes 
        ELSE classes + 1            
    END
WHERE classes IS NOT NULL;
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getStuuserBy = function getStuuserBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_user AS tb1 
                WHERE role_id = 2 `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}


Task.getUserById = function getUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.*,
        tb2.*
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        WHERE tb1.user_id = 
        ${connection.escape(data.user_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.insertUser = function insertUser(data, connection) {
  return new Promise((resolve, reject) => {
    const user_id = uuidv4()
    bcrypt.hash(data.password, saltRounds, function (err, hashedPassword) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        let sql = `INSERT INTO ${db["base"]}.tb_user SET 
                    user_id = ${connection.escape(user_id)}, 
                    member_id = ${connection.escape(data.member_id)}, 
                    username = ${connection.escape(data.username)}, 
                    password = ${connection.escape(hashedPassword)}, 
                    prefix_id = ${connection.escape(data.prefix_id)},
                    firstname = ${connection.escape(data.firstname)}, 
                    lastname = ${connection.escape(data.lastname)}, 
                    tel = ${connection.escape(data.tel)}, 
                    email = ${connection.escape(data.email)}, 
                    role_id = ${connection.escape(data.role_id)},
                    classes = ${connection.escape(data.classes)},
                    user_status = ${connection.escape(data.user_status)},
                    academic = ${connection.escape(data.academic)},
                    is_active = 1,
                    create_date = now(),
                    create_by = ${connection.escape(data.create_by)},
                    base64 = ${connection.escape(data.base64)}
                    `
        connection.query(sql, function (err, res) {
          if (err) {
            reject({ data: [], require: false, err: err })
          } else {
            resolve({ data: [], require: true })
          }
        })
      }
    })
  })
}
Task.checkLogin = function checkLogin(data, connection) {
  return new Promise((resolve, reject) => {
    let sql =
      `
    SELECT * 
    FROM ${db["base"]}.tb_user AS tb1 LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
    WHERE username = ${connection.escape(data.username)};
    `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (res.length === 0) {
          resolve({ data: [], require: false, err: "User not found" })
        } else {
          const hashedPassword = res[0].password
          bcrypt.compare(data.password, hashedPassword, function (err, match) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else if (!match) {
              resolve({ data: [], require: false, err: "Incorrect password" })
            } else {
              res[0].password = "อยากขาวทักแชท"
              resolve({ data: res, require: true })
            }
          })
        }
      }
    })
  })
}

Task.updateUserById = function updateUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_repass = ""
    if (data.password != "" && data.password != null) {
      let newPass = bcrypt.hashSync(data.password, saltRounds)
      str_repass += `password = ${connection.escape(newPass)},`
    }
    let sql = `
              UPDATE ${db["base"]}.tb_user SET 
              username = ${connection.escape(data.username)}, 
              ${str_repass}
              prefix_id = ${connection.escape(data.prefix_id)},
              firstname = ${connection.escape(data.firstname)}, 
              lastname = ${connection.escape(data.lastname)}, 
              tel = ${connection.escape(data.tel)}, 
              email = ${connection.escape(data.email)}, 
              role_id = ${connection.escape(data.role_id)},
              tel = ${connection.escape(data.tel)}, 
              email = ${connection.escape(data.email)}, 
              academic = ${connection.escape(data.academic)}, 
              user_status = ${connection.escape(data.user_status)}, 
              classes = ${connection.escape(data.classes)}, 
              update_date = now(),
              update_by = ${connection.escape(data.update_by)},
              base64 = ${connection.escape(data.base64)}
              WHERE user_id = ${connection.escape(data.user_id)}
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.updateEnddateById = function updateEnddateById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_repass = ""
    if (data.password != "" && data.password != null) {
      let newPass = bcrypt.hashSync(data.password, saltRounds)
      str_repass += `password = ${connection.escape(newPass)},`
    }
    let sql = `
              UPDATE ${db["base"]}.tb_user SET 
              end_date = ${connection.escape(data.end_date)}
              WHERE user_id = ${connection.escape(data.user_id)}
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteUserById = function deleteUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_user WHERE user_id = ${connection.escape(data.user_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getUserMemberBy = function getUserMemberBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT COUNT(tb1.user_id) AS members
                FROM ${db["base"]}.tb_user AS tb1 
                WHERE user_status = 1 `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getCountMemberBy = function getCountMemberBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb1.user_status, COUNT(tb1.user_id) AS count
                FROM ${db["base"]}.tb_user AS tb1 
                GROUP BY tb1.user_status
                ORDER BY tb1.user_status ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getCountMemberByClasses = function getCountMemberByClasses(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb1.classes, COUNT(tb1.user_id) AS count
                FROM ${db["base"]}.tb_user AS tb1 
                WHERE tb1.user_status != "2"
                GROUP BY tb1.classes
                ORDER BY tb1.classes ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getUserMemberBy = function getUserMemberBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(data.params)
    let sql = `
        SELECT 
        tb1.user_id,
        tb1.username,
        tb1.prefix_id,
        tb1.firstname,
        tb1.lastname,
        tb1.is_active,
        tb1.member_id,
        tb2.role_name,
        CONCAT(tb1.firstname, ' ', tb1.lastname) AS student_name,
        tb1.user_status
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        WHERE 
        tb1.user_status = "1" AND
        ${filters}
        ${sorter}
        ${pagination}
        `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true })
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_user WHERE  ${filters}`
          connection.query(sql, function (err, res_total) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else {
              resolve({ data: res, total: res_total[0].total, require: true })
            }
          })
        }
      }
    })
  })
}


module.exports = Task
