const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getSubcaseBy = function getSubcaseBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_subcase AS tb1 
                WHERE true `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};
Task.getSubcaseByGroup = function getSubcaseByGroup(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );
    let sql = `
SELECT tb1.subcase_table_uuid,tb1.case_table_uuid,tb1.subcase_name,tb1.book_table_uuid,tb2.case_table_uuid,tb2.case_name,tb3.book_name,tb3.book_id,tb3.book_title,tb3.synopsis
                FROM ${db["base"]}.tb_subcase AS tb1 
                  LEFT JOIN ${db["base"]}.tb_case as tb2 on tb1.case_table_uuid = tb2.case_table_uuid
                  LEFT JOIN ${db["base"]}.tb_book as tb3 on tb3.book_table_uuid = tb1.book_table_uuid
                WHERE   ${filters}
            --    ${sorter}
            --    ${pagination}
                ORDER BY tb1.create_date DESC`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `
          SELECT COUNT(*) AS total
          FROM ${db["base"]}.tb_subcase AS tb1
          LEFT JOIN ${db["base"]}.tb_case AS tb2 ON tb1.case_table_uuid = tb2.case_table_uuid
          LEFT JOIN ${db["base"]}.tb_book AS tb3 ON tb3.book_table_uuid = tb1.book_table_uuid
          WHERE ${filters}
        `;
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
Task.getSubcaseById = function getSubcaseById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_subcase AS tb1 
        WHERE tb1.subcase_table_uuid = ${connection.escape(
          data.subcase_table_uuid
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

Task.insertSubcase = function insertSubcase(data, connection) {
  return new Promise((resolve, reject) => {
    let subcase_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_subcase SET
                subcase_table_uuid = ${connection.escape(subcase_table_uuid)},
                subcase_name = ${connection.escape(data.subcase_name)},
                book_table_uuid = ${connection.escape(data.book_table_uuid)},
                case_table_uuid = ${connection.escape(data.case_table_uuid)},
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

Task.updateSubcaseById = function updateSubcaseById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_subcase SET 
        subcase_name = ${connection.escape(data.subcase_name)},
        case_table_uuid = ${connection.escape(data.case_table_uuid)},
        book_table_uuid = ${connection.escape(data.book_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE subcase_table_uuid = ${connection.escape(
          data.subcase_table_uuid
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

Task.deleteSubcaseById = function deleteSubcaseById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_subcase WHERE subcase_table_uuid = ${connection.escape(
      data.subcase_table_uuid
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
