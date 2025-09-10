const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getMemberBy = function getMemberBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_member AS tb1 
                WHERE true `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getMemberById = function getMemberById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_member AS tb1 
        WHERE tb1.member_table_uuid = 
        ${connection.escape(data.member_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertMember = function insertMember(data, connection) {
  return new Promise((resolve, reject) => {
    let member_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_member SET
                member_table_uuid = ${connection.escape(member_table_uuid)},
                member_id = ${connection.escape(data.member_id)},
                first_name = ${connection.escape(data.first_name)},
                last_name = ${connection.escape(data.last_name)},
                email =  ${connection.escape(data.email)},
                tel =  ${connection.escape(data.tel)},
                type =  ${connection.escape(data.type)},
                is_active = true,
                create_date = now(), 
                create_by =  ${connection.escape(data.user_id)}
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}

Task.updateMemberById = function updateMemberById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_member SET 
        member_id = ${connection.escape(data.member_id)},
        first_name = ${connection.escape(data.first_name)},
        last_name = ${connection.escape(data.last_name)},
        email =  ${connection.escape(data.email)},
        tel =  ${connection.escape(data.tel)},
        type =  ${connection.escape(data.type)},
        update_date = now(),
        update_by = ${connection.escape(data.user_id)}
        WHERE member_table_uuid = ${connection.escape(data.member_table_uuid)}`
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
    let sql = `UPDATE ${db["base"]}.tb_member SET 
        member_id = ${connection.escape(data.member_id)},
        enddate = ${connection.escape(data.enddate)}
        WHERE member_table_uuid = ${connection.escape(data.member_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteMemberById = function deleteMemberById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_member WHERE member_table_uuid = ${connection.escape(data.member_table_uuid)}`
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
