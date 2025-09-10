const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getCategoryBy = function getCategoryBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_category AS tb1 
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

Task.getCategoryById = function getCategoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_category AS tb1 
        WHERE tb1.category_table_uuid = 
        ${connection.escape(data.category_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertCategory = function insertCategory(data, connection) {
  return new Promise((resolve, reject) => {
    let category_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_category SET
                category_table_uuid = ${connection.escape(category_table_uuid)},
                category_id = ${connection.escape(data.category_id)},
                category_name = ${connection.escape(data.category_name)},
                book_table_uuid = ${connection.escape(data.book_table_uuid)},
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

Task.updateCategoryById = function updateCategoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_category SET 
        category_id = ${connection.escape(data.category_id)},
        category_name = ${connection.escape(data.category_name)},
        book_table_uuid = ${connection.escape(data.book_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.user_id)}
        WHERE category_table_uuid = ${connection.escape(data.category_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getPermissionCategoryBy = function getPermissionCategoryBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_permission_book AS tb1 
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

Task.updatePermissionBookBy = function updatePermissionBookBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    data.category.map((item) => {
      sql += `UPDATE ${db["base"]}.tb_permission_book SET 
      is_active = ${connection.escape(item.is_active)}
      WHERE category_id = ${connection.escape(item.category_id)};
      `
    })
    console.log(sql)
    
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteCategoryById = function deleteCategoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_category WHERE category_table_uuid = ${connection.escape(data.category_table_uuid)}`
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
