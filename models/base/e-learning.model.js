const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getElearningBy = function getElearningBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(data.params)
    let sql = `
                SELECT 
                tb1.e_learning_table_uuid,
                tb1.e_learning_name,
                tb1.title,
                tb1.create_date,
                tb1.description
                FROM ${db["base"]}.tb_e_learning AS tb1 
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
                      sql = `SELECT COUNT (*) AS total FROM tb_e_learning WHERE  ${filters}`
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

Task.getElearningById = function getElearningById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_e_learning AS tb1 
        WHERE tb1.e_learning_table_uuid = 
        ${connection.escape(data.e_learning_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertElearning = function insertElearning(data, connection) {
  return new Promise((resolve, reject) => {
    const e_learning_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_e_learning SET
                e_learning_table_uuid = ${connection.escape(e_learning_table_uuid)},
                e_learning_name = ${connection.escape(data.e_learning_name)},
                title = ${connection.escape(data.title)},
                description = ${connection.escape(data.description)},
                is_active = true,
                create_date = now(),
                create_by =  ${connection.escape(data.create_by)}
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: e_learning_table_uuid }, require: true })
      }
    })
  })
}

Task.updateElearningById = function updateElearningById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_e_learning SET 
        e_learning_name = ${connection.escape(data.e_learning_name)},
        title = ${connection.escape(data.title)},
        description = ${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE e_learning_table_uuid = ${connection.escape(data.e_learning_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { updateId: data.e_learning_table_uuid }, require: true });
      }
    })
  })
}

Task.deleteElearningById = function deleteElearningById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_e_learning WHERE e_learning_table_uuid = ${connection.escape(data.e_learning_table_uuid)}`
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
