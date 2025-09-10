const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
    this.task = task.task;
    this.status = task.status;
    this.created_at = new Date();
};

Task.getReportClassBy = function getReportClassBy(
    data,
    connection
) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT 
        tb1.book_date,
        tb1.registration_number, 
        tb1.book_name,
        tb1.book_type, 
        tb1.category, 
        tb1.sub_category, 
        tb1.book_author, 
        tb1.book_language  
        FROM ${db["base"]}.tb_book AS tb1 
        WHERE tb1.book_date >= '${data.start_date}' AND tb1.book_date <= '${data.end_date}'
        ORDER BY tb1.book_date ASC`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getReportMemberBy = function getReportMemberBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT 
          tb1.book_date,
          tb1.registration_number, 
          tb1.book_name,
          tb1.book_type, 
          tb1.category, 
          tb1.sub_category, 
          tb1.book_author, 
          tb1.book_language  
        FROM ${db["base"]}.tb_book AS tb1 
        WHERE DATE(tb1.book_date) = '${data.day}' 
        ORDER BY tb1.book_date ASC`;

        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getReportStudentBy = function getReportStudentBy(
    data,
    connection
) {
    return new Promise((resolve, reject) => {
        let sql = `
          SELECT 
          tb1.book_date,
          tb1.registration_number, 
          tb1.book_name,
          tb1.book_type, 
          tb1.category, 
          tb1.sub_category, 
          tb1.book_author, 
          tb1.book_language  
          FROM ${db["base"]}.tb_book AS tb1 
          WHERE tb1.book_date >= '${data.start_date}' AND tb1.book_date <= '${data.end_date}'
          ORDER BY tb1.book_date ASC`;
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
