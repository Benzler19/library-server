const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getFeeBy = function getFeeBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_fee AS tb1 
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
Task.insertFee = function insertFee(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ` INSERT INTO ${db["base"]}.tb_fee
      (fee_id,fee)
        VALUES 
        (${connection.escape(data.fee_id)},${connection.escape(data.fee)}) as new 
          ON DUPLICATE KEY UPDATE 
          fee = new.fee ;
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
module.exports = Task
