const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
};

Task.getLogLoginBy = function getLogLoginBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT tb1.*, tb2.member_id, tb2.username, CONCAT(tb2.firstname, " ", tb2.lastname) AS member_name, tb2.role_id, tb3.role_name
      FROM (
          SELECT user_table_uuid, MAX(date_time) AS max_date_time
          FROM ${db["base"]}.tb_log_login
          GROUP BY user_table_uuid
      ) AS latest_login
      LEFT JOIN ${db["base"]}.tb_log_login AS tb1 ON latest_login.user_table_uuid = tb1.user_table_uuid AND latest_login.max_date_time = tb1.date_time
      LEFT JOIN ${db["base"]}.tb_user AS tb2 ON tb1.user_table_uuid = tb2.user_id
      LEFT JOIN ${db["base"]}.tb_role AS tb3 ON tb2.role_id = tb3.role_id
      ORDER BY tb1.date_time DESC 
      LIMIT 10`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertLogLogin = function insertLogLogin(data, connection) {
  return new Promise((resolve, reject) => {
    let log_login_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_log_login SET
                  log_login_table_uuid = ${connection.escape(log_login_table_uuid)},
                  user_table_uuid = ${connection.escape(data.user_table_uuid)},
                  date_time = now() 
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


module.exports = Task;
