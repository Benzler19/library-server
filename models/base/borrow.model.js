const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getBorrowBy = function getBorrowBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );
    let condition =''
    if(data.start_date != '' && data.start_date != undefined){
      condition += `AND borrow_date between ${connection.escape(data.start_date)} and ${connection.escape(data.end_date)}`
    }

    let sql = `
                SELECT 
                    tb1.*,
                    CONCAT(tb3.firstname, " ", tb3.lastname) AS member_name,
                    tb3.member_id,
                    SUM(tb4.quantity) AS quantity
                FROM 
                ${db["base"]}.tb_borrow AS tb1
                LEFT JOIN  
                ${db["base"]}.tb_user AS tb3 ON tb1.member_table_uuid = tb3.member_id
                LEFT JOIN  
                ${db["base"]}.tb_borrow_book AS tb4 ON tb1.borrow_table_uuid = tb4.borrow_table_uuid
                WHERE 
                    true 
                    ${condition}
               
                GROUP BY 
                    tb1.borrow_table_uuid,
                    tb1.member_table_uuid,
                    tb3.firstname,  
                    tb3.lastname    
                    ${sorter}
                    ${pagination}
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_borrow WHERE  ${filters}`;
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

Task.getReportBorrowBy = function getBorrowById(data, connection) {
  return new Promise((resolve, reject) => {

    let condition =''
    if(data.start_date != '' && data.start_date != undefined){
      condition += `AND borrow_date between ${connection.escape(data.start_date)} and ${connection.escape(data.end_date)}`
    }
    let sql = `
        SELECT borrow_book_table_uuid,member_id,concat(firstname,'  ',lastname) as name,registration_number,book_name,quantity,borrow_date,status_borrow
          FROM library_db.tb_borrow_book tb1 
          LEFT JOIN tb_borrow tb2 on tb1.borrow_table_uuid = tb2.borrow_table_uuid
          LEFT JOIN tb_book tb3 on tb3.book_table_uuid = tb1.book_table_uuid
          LEFT JOIN tb_user tb4 on tb4.member_id = tb2.member_table_uuid
          WHERE 1 
          ${condition}
          ;`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getBorrowById = function getBorrowById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT tb1.*,tb2.book_name,CONCAT(tb3.firstname," ",tb3.lastname) AS member_name, tb3.user_id,  
        Abs(DATEDIFF(DATE(DATE_ADD(SUBSTRING_INDEX(tb1.set_date, 'T', 1), INTERVAL 1 DAY)),Date(now()))) AS count_day,
        DATEDIFF(DATE(DATE_ADD(SUBSTRING_INDEX(tb1.set_date, 'T', 1), INTERVAL 1 DAY)),Date(now())) AS count_day_no_abs
        FROM ${db["base"]}.tb_borrow AS tb1 
        LEFT JOIN  ${
          db["base"]
        }.tb_book AS tb2 ON tb1.book_table_uuid = tb2.book_table_uuid
        LEFT JOIN  ${
          db["base"]
        }.tb_user AS tb3 ON tb1.member_table_uuid = tb3.member_id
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

Task.getBorrowByMemberId = function getBorrowByMemberId(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );

    let sql = `
        SELECT tb1.borrow_table_uuid,tb1.borrow_date,tb1.revert_date,tb3.book_name,tb2.book_table_uuid,tb1.status_borrow
        FROM ${db["base"]}.tb_borrow AS tb1 
        LEFT JOIN ${db["base"]}.tb_borrow_book as tb2 ON tb1.borrow_table_uuid = tb2.borrow_table_uuid
        LEFT JOIN  ${db["base"]}.tb_book AS tb3 ON tb2.book_table_uuid = tb3.book_table_uuid
        WHERE tb1.member_table_uuid = ${connection.escape(data.member_id)}
        ${pagination}
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT(*) AS total FROM tb_borrow AS tb1   
                  LEFT JOIN ${
                    db["base"]
                  }.tb_borrow_book as tb2 ON tb1.borrow_table_uuid = tb2.borrow_table_uuid
                  WHERE  tb1.member_table_uuid = ${connection.escape(
                    data.member_id
                  )} 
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

Task.insertBorrow = function insertBorrow(data, connection) {
  return new Promise((resolve, reject) => {
    let borrow_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_borrow SET
                borrow_table_uuid = ${connection.escape(borrow_table_uuid)},
                member_table_uuid = ${connection.escape(
                  data.member_table_uuid
                )},
                borrow_date = ${connection.escape(data.borrow_date)},
                set_date = ${connection.escape(data.set_date)},
                revert_date =  ${connection.escape(data.revert_date)},
                book_table_uuid =  ${connection.escape(data.book_table_uuid)},
                count_revert =  ${connection.escape(data.count_revert)},
                status_borrow =  ${connection.escape(data.status_borrow)},
                status_charge =  ${connection.escape(data.status_charge)},
                is_active = true,
                create_date = now(), 
                create_by =  ${connection.escape(data.user_id)}
            `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: borrow_table_uuid }, require: true });
      }
    });
  });
};

Task.updateBorrowById = function updateBorrowById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_borrow SET 
        member_table_uuid = ${connection.escape(data.member_table_uuid)},
        borrow_date = ${connection.escape(data.borrow_date)},
        set_date = ${connection.escape(data.set_date)},
        revert_date =  ${connection.escape(data.revert_date)},
        book_table_uuid =  ${connection.escape(data.book_table_uuid)},
        count_revert =  ${connection.escape(data.count_revert)},
        status_borrow =  ${connection.escape(data.status_borrow)},
        status_charge =  ${connection.escape(data.status_charge)},
        update_date = now(),
        update_by = ${connection.escape(data.user_id)}
        WHERE borrow_table_uuid = ${connection.escape(data.borrow_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteBorrowById = function deleteBorrowById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${
      db["base"]
    }.tb_borrow WHERE borrow_table_uuid = ${connection.escape(
      data.borrow_table_uuid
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

Task.getBorrowLateBy = function getBorrowLateBy(data, connection) {
  const { filters, sorter, pagination } = connection.generatePageBy(
    data.params
  );
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT 
                    tb1.*,
                    CONCAT(tb3.firstname, " ", tb3.lastname) AS member_name,
                    tb3.member_id,
                    SUM(tb4.quantity) AS quantity,
                    ABS(DATEDIFF(DATE(DATE_ADD(SUBSTRING_INDEX(tb1.set_date, 'T', 1), INTERVAL 1 DAY)),Date(now()))) AS count_day
                FROM 
                ${db["base"]}.tb_borrow AS tb1
                LEFT JOIN  
                ${db["base"]}.tb_user AS tb3 ON tb1.member_table_uuid = tb3.member_id
                LEFT JOIN  
                ${db["base"]}.tb_borrow_book AS tb4 ON tb1.borrow_table_uuid = tb4.borrow_table_uuid
                WHERE 
                  true AND tb1.status_borrow = 1 AND DATEDIFF(DATE(DATE_ADD(SUBSTRING_INDEX(tb1.set_date, 'T', 1), INTERVAL 1 DAY)),Date(now())) < 0
                GROUP BY 
                    tb1.borrow_table_uuid,
                    tb1.member_table_uuid,
                    tb3.firstname,  
                    tb3.lastname    
                    ${sorter}
                    ${pagination}
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_borrow WHERE  ${filters}`;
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

Task.updateCheckPlayById = function updateCheckPlayById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_borrow SET 
        checkPlay = ${connection.escape(data.checkPlay)}
        WHERE borrow_table_uuid = ${connection.escape(data.borrow_table_uuid)}`;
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
