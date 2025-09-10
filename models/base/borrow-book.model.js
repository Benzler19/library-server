const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getBorrowBookBy = function getBorrowBookBy(data, connection) {
  var str_borrow_id = ""
  if(data.borrow_table_uuid){
    str_borrow_id = `AND tb1.borrow_table_uuid = "${data.borrow_table_uuid}"`
  }
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb1.*,tb2.category, tb2.sub_category, tb3.borrow_date
                FROM ${db["base"]}.tb_borrow_book AS tb1 
                LEFT JOIN ${db["base"]}.tb_book AS tb2 ON tb1.book_table_uuid = tb2.book_table_uuid
                LEFT JOIN ${db["base"]}.tb_borrow AS tb3 ON tb1.borrow_table_uuid = tb3.borrow_table_uuid
                WHERE true ${str_borrow_id}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertBorrowBook = function insertBorrowBook(data, connection) {
  data.book.map((item) => {
    return new Promise((resolve, reject) => {
      let borrow_book_table_uuid = uuidv4();
      let sql = `INSERT INTO ${db["base"]}.tb_borrow_book SET
                        borrow_book_table_uuid = ${connection.escape(borrow_book_table_uuid)},
                        borrow_table_uuid = ${connection.escape(data.borrow_table_uuid)},
                        book_table_uuid = ${connection.escape(item.book_table_uuid)},
                        quantity = ${connection.escape(item.quantity)}
                    `;
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err });
        } else {
          resolve({ data: { insertId: res.insertId }, require: true });
        }
      });
    });
  });
};

Task.deleteBorrowBookById = function deleteBorrowBookById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_borrow_book WHERE borrow_table_uuid = ${connection.escape(data.borrow_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getBorrowBookById = function getBorrowBookById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT tb1.*, tb2.member_table_uuid, tb2.borrow_date, tb2.set_date, tb2.revert_date, tb4.prefix_id, 
        CONCAT(tb4.firstname," ",tb4.lastname) AS member_name, tb4.email, tb4.tel, tb5.role_name, tb3.book_id, tb3.book_name, 
        tb3.book_author, tb3.base64 AS book_img, tb3.category, tb3.sub_category, tb3.book_create, tb3.book_ref, tb3.book_page, tb3.book_price, tb3.book_isbn,
        Abs(DATEDIFF(DATE(DATE_ADD(SUBSTRING_INDEX(tb2.set_date, 'T', 1), INTERVAL 1 DAY)),Date(now()))) AS count_day,
        tb2.checkPlay
        FROM ${db["base"]}.tb_borrow_book AS tb1 
        LEFT JOIN  ${db["base"]}.tb_borrow AS tb2 ON tb1.borrow_table_uuid = tb2.borrow_table_uuid
        LEFT JOIN  ${db["base"]}.tb_book AS tb3 ON tb1.book_table_uuid = tb3.book_table_uuid
        LEFT JOIN  ${db["base"]}.tb_user AS tb4 ON tb2.member_table_uuid = tb4.member_id
        LEFT JOIN  ${db["base"]}.tb_role AS tb5 ON tb4.role_id = tb5.role_id
        WHERE tb1.borrow_table_uuid = 
        ${connection.escape(data.borrow_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getBorrowBookByYear = function getBorrowBookByYear(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb2.category, SUM(tb1.quantity) AS quantity, DATE_FORMAT(tb3.borrow_date, '%m') AS month
                FROM ${db["base"]}.tb_borrow_book AS tb1 
                LEFT JOIN ${db["base"]}.tb_book AS tb2 ON tb1.book_table_uuid = tb2.book_table_uuid
                LEFT JOIN ${db["base"]}.tb_borrow AS tb3 ON tb1.borrow_table_uuid = tb3.borrow_table_uuid
                WHERE DATE_FORMAT(tb3.borrow_date, '%Y') = '${data.year}'
                GROUP BY tb2.category, DATE_FORMAT(tb3.borrow_date, '%m')
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getCountBorrowByCategory = function getCountBorrowByCategory(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT category, FORMAT(SUM(tb1.quantity), 0) AS count_book
        FROM ${db["base"]}.tb_borrow_book AS tb1 
        LEFT JOIN ${db["base"]}.tb_book AS tb2 ON tb1.book_table_uuid = tb2.book_table_uuid
        GROUP BY tb2.category
        ORDER BY tb2.category ASC`;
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
