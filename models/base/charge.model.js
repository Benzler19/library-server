const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getChargeBy = function getChargeBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_charge AS tb1 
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

Task.getChargeById = function getChargeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_charge AS tb1 
        WHERE tb1.charge_table_uuid = 
        ${connection.escape(data.charge_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertCharge = function insertCharge(data, connection) {
  return new Promise((resolve, reject) => {
    let charge_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_charge SET
                charge_table_uuid = ${connection.escape(charge_table_uuid)},
                borrow_table_uuid = ${connection.escape(data.borrow_table_uuid)},
                charge_count = ${connection.escape(data.charge_count)},
                is_active = true,
                create_date = now(), 
                create_by =  ${connection.escape(data.user_id)},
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

Task.updateChargeById = function updateChargeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_charge SET 
        borrow_table_uuid = ${connection.escape(data.borrow_table_uuid)},
        charge_count = ${connection.escape(data.charge_count)},
        update_date = now(),
        update_by = ${connection.escape(data.user_id)}
        WHERE charge_table_uuid = ${connection.escape(data.charge_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteChargeById = function deleteChargeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_charge WHERE charge_table_uuid = ${connection.escape(data.charge_table_uuid)}`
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
