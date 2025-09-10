const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getCaseBy = function getCaseBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );
    const whereClause = filters ? `WHERE ${filters}` : "";
    const orderByClause = sorter ? `${sorter}` : "ORDER BY tb1.case_name DESC";
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_case AS tb1
                ${whereClause}
                ${orderByClause}
                ${pagination}`;

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT(*) AS total FROM ${db["base"]}.tb_case ${whereClause}`;
          connection.query(sql, function (err, res_total) {
            if (err) {
              reject({ data: [], require: false, err: err });
            } else {
              resolve({ data: res, total: res_total[0].total, require: true });
            }
          });
        }
      }
    });
  });
};

Task.getCaseById = function getCaseById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_case AS tb1 
        WHERE tb1.case_table_uuid = ${connection.escape(data.case_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertCase = function insertCase(data, connection) {
  return new Promise((resolve, reject) => {
    let case_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_case SET
                case_table_uuid = ${connection.escape(case_table_uuid)},
                case_name = ${connection.escape(data.case_name)},
                description = ${connection.escape(data.description)},
                is_active = true,
                create_date = now(), 
                create_by =  ${connection.escape(data.create_by)}
            `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res.insertId }, require: true });
      }
    });
  });
};

Task.updateCaseById = function updateCaseById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_case SET 
        case_name = ${connection.escape(data.case_name)},
        description = ${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE case_table_uuid = ${connection.escape(data.case_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteCaseById = function deleteCaseById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_case WHERE case_table_uuid = ${connection.escape(
      data.case_table_uuid
    )}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

module.exports = Task;
