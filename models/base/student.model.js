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

Task.getStudentBy = function getStudentBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(data.params)
    let sql = `
       SELECT 
        tb1.user_id,
        tb1.username,
        tb1.prefix_id,
        tb1.firstname,
        tb1.lastname,
        tb1.academic,
        tb1.is_active,
        tb1.member_id,
        tb2.role_name,
        tb1.classes,
        tb1.student_id
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        WHERE tb1.user_status = "0" AND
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

Task.getStudentUpClassBy = function getStudentUpClassBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
    SELECT 
    tb1.user_id,
    tb1.academic,
    tb1.classes,
    CONCAT(tb1.firstname, " " ,tb1.lastname) AS name
    FROM ${db["base"]}.tb_user AS tb1
    LEFT JOIN library_db.tb_role AS tb2 ON tb1.role_id = tb2.role_id
    WHERE tb1.classes IS NOT NULL AND tb1.classes != ''
    GROUP BY tb1.academic, tb1.classes, tb1.user_id
    HAVING COUNT(*) = 1
    ORDER BY tb1.classes ASC;
     `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};


Task.getStudentById = function getStudentById(data, connection) {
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
Task.insertStudent = function insertStudent(data, connection) {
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
                    student_id = ${connection.escape(data.student_id)},
                    user_status = ${connection.escape(data.user_status)},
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

Task.updateStudentById = function updateStudentById(data, connection) {
  let sql = ""
  data.students.forEach(item => {
    sql += `
    UPDATE ${db["base"]}.tb_user SET 
    classes = ${connection.escape(item.classes)}
    WHERE academic = ${connection.escape(item.academic)}
    AND classes = ${connection.escape(item.classes)};
  `
  })
  return new Promise((resolve, reject) => {
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
}



Task.deleteStudentById = function deleteStudentById(data, connection) {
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

module.exports = Task
