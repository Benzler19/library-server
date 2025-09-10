const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getBookBy = function getBookBy(data, connection) {
  var str_sub = "";
  var registration_number = "";
  if (data.sub_category) {
    str_sub = `AND tb1.sub_category = ${data.sub_category}`;
  }
  if (data.registration_number) {
    registration_number = `AND tb1.registration_number = "${data.registration_number}"`;
  }
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );
    let sql = `
                SELECT 
                tb1.book_table_uuid,
                tb1.book_name,
                tb1.registration_number,
                tb1.book_id,
                tb1.book_price,
                tb1.category,
                tb1.sub_category,
                tb1.book_date,
                tb1.book_author,
                tb1.pseudonym,
                tb1.keyword,
                tb1.book_create,
                tb1.printery,
                tb1.book_ref,
                tb1.book_start,
                tb1.book_page,
                tb1.book_isbn,
                tb1.book_title,
                tb1.catalog_card,
                tb1.author_card,
                tb1.title_card,
                tb1.book_language,
                tb1.book_type
                FROM ${db["base"]}.tb_book AS tb1 
                WHERE 
                ${filters}
                ${sorter}
                ${pagination}
                ${str_sub} 
                ${registration_number}
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_book WHERE  ${filters}`;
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

Task.getHeaderBook = function getHeaderBook(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                  WITH category_counts AS (
                      SELECT 
                          category, 
                          COUNT(category) AS category_count
                      FROM 
                          ${db["base"]}.tb_borrow_book AS tb1
                      LEFT JOIN 
                          ${db["base"]}.tb_book AS tb2 
                      ON 
                          tb1.book_table_uuid = tb2.book_table_uuid
                      GROUP BY 
                          category
                  )

                  SELECT 
                      (SELECT COUNT(book_table_uuid) FROM ${db["base"]}.tb_book) AS total_book_count,
                      (SELECT COUNT(status_borrow) FROM ${db["base"]}.tb_borrow) AS total_borrow,
                      (SELECT COUNT(status_borrow) FROM ${db["base"]}.tb_borrow WHERE status_borrow = 1) AS not_revert,
                      (SELECT category FROM category_counts ORDER BY category_count DESC LIMIT 1) AS top_category,
                      (SELECT category_count FROM category_counts ORDER BY category_count DESC LIMIT 1) AS top_category_count;

                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getHistoryBookBy = function getHistoryBookBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { pagination } = connection.generatePageBy(data.params);
    let sql = `
                SELECT borrow_book_table_uuid,book_name,status_borrow,borrow_date,set_date, revert_date, CONCAT(firstname,' ', lastname) AS student_name
                FROM ${db["base"]}.tb_borrow_book AS tb1 
                  LEFT JOIN ${db["base"]
      }.tb_borrow as tb2 on tb1.borrow_table_uuid = tb2.borrow_table_uuid
                  LEFT JOIN ${db["base"]
      }.tb_book as tb3 on tb1.book_table_uuid = tb3.book_table_uuid 
                  LEFT JOIN ${db["base"]
      }.tb_user as tb4 on tb2.member_table_uuid = tb4.member_id
                WHERE tb1.book_table_uuid = ${connection.escape(
        data.book_table_uuid
      )}
                ${pagination}
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT(*) as total
                FROM ${db["base"]}.tb_borrow_book AS tb1 
                  LEFT JOIN ${db["base"]
            }.tb_borrow as tb2 on tb1.borrow_table_uuid = tb2.borrow_table_uuid
                  LEFT JOIN ${db["base"]
            }.tb_book as tb3 on tb1.book_table_uuid = tb3.book_table_uuid 
                WHERE tb1.book_table_uuid = ${connection.escape(
              data.book_table_uuid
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
Task.getSearchBookBy = function getBookBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );
    let sql = `
                SELECT 
                tb1.book_table_uuid,
                tb1.book_name,
                tb1.book_title
                FROM ${db["base"]}.tb_book AS tb1 
                WHERE 
                ${filters}
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res }, require: true });
      }
    });
  });
};
Task.getBookById = function getBookById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_book AS tb1 
        WHERE tb1.book_table_uuid = ${connection.escape(data.book_table_uuid)}`;

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getBookNewBy = function getBookNewBy(data, connection) {
  var str_sub = "";
  var str_book_id = "";
  if (data.sub_category) {
    str_sub = `AND tb1.sub_category = ${data.sub_category}`;
  }
  if (data.book_id) {
    str_book_id = `AND tb1.book_id = "${data.book_id}"`;
  }
  return new Promise((resolve, reject) => {
    const { filters, sorter, pagination } = connection.generatePageBy(
      data.params
    );
    let sql = `
                SELECT 
                tb1.*
                FROM ${db["base"]}.tb_book AS tb1 
                WHERE tb1.new_book = "1" AND
                ${filters}
                ${sorter}
                ${pagination}
                ${str_sub} 
                ${str_book_id}
                `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true });
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_book WHERE  ${filters}`;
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

Task.insertBook = function insertBook(data, connection) {
  return new Promise((resolve, reject) => {
    const book_table_uuid = uuidv4();
    const keyword = Array.isArray(data.keyword)
      ? data.keyword.join(",")
      : data.keyword;
    let sql = `INSERT INTO ${db["base"]}.tb_book SET
                book_table_uuid = ${connection.escape(book_table_uuid)},
                registration_number = ${connection.escape(
      data.registration_number
    )},
                base64 = ${connection.escape(data.base64)},
                book_type = ${connection.escape(data.book_type)},
                book_id = ${connection.escape(data.book_id)},
                book_name = ${connection.escape(data.book_name)},
                book_author = ${connection.escape(data.book_author)},
                book_page = ${connection.escape(data.book_page)},
                book_ref =  ${connection.escape(data.book_ref)},
                book_title =  ${connection.escape(data.book_title)},
                book_create =  ${connection.escape(data.book_create)},
                book_price =  ${connection.escape(data.book_price)},
                book_start =  ${connection.escape(data.book_start)},
                category =  ${connection.escape(data.category)},
                sub_category =  ${connection.escape(data.sub_category)},
                book_date =  ${connection.escape(data.book_date)},
                book_isbn =  ${connection.escape(data.book_isbn)},
                pseudonym = ${connection.escape(data.pseudonym)},
                keyword = ${connection.escape(keyword)}, 
                synopsis = ${connection.escape(data.synopsis)},
                printery = ${connection.escape(data.printery)},
                acquirement = ${connection.escape(data.acquirement)},
                start_date = ${connection.escape(data.start_date)},
                type_reference = ${connection.escape(data.type_reference)},
                reference = ${connection.escape(data.reference)},
                book_language = ${connection.escape(data.book_language)},
                catalog_card = '0',
                author_card = '0',
                title_card = '0',
                new_book = true,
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

Task.insertExcelbook = function insertExcelbook(data, connection) {
  return new Promise((resolve, reject) => {
    let book_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_book SET
                book_table_uuid = ${connection.escape(book_table_uuid)},
                book_name = ${connection.escape(data.book_name)},
                book_title = ${connection.escape(data.book_title)},
                book_page = ${connection.escape(data.book_page)},
                book_ref = ${connection.escape(data.book_ref)},
                book_create = ${connection.escape(data.book_create)},
                book_price = ${connection.escape(data.book_price)},
                book_start = ${connection.escape(data.book_start)},
                book_isbn = ${connection.escape(data.book_isbn)},
                keyword = ${connection.escape(data.keyword)},
                book_id = ${connection.escape(data.book_id)},
                category = ${connection.escape(data.category)},
                sub_category = ${connection.escape(data.sub_category)},
                synopsis = ${connection.escape(data.synopsis)},
                printery = ${connection.escape(data.printery)},
                start_date = ${connection.escape(data.start_date)},
                book_language = ${connection.escape(data.book_language)},
                acquirement = ${connection.escape(data.acquirement)},
                type_reference = ${connection.escape(data.type_reference)},
                reference = ${connection.escape(data.reference)},
                pseudonym = ${connection.escape(data.pseudonym)},
                book_author = ${connection.escape(data.book_author)},
                book_date = ${connection.escape(data.book_date)},
                registration_number =${connection.escape(data.registration_number)},
                book_type = ${connection.escape(data.book_type)} ,
                catalog_card = false,
                author_card = false,
                title_card = false,
                new_book = true,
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
Task.updateBookById = function updateBookById(data, connection) {
  const keyword = Array.isArray(data.keyword)
    ? data.keyword.join(",")
    : data.keyword;
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_book SET 
        registration_number = ${connection.escape(data.registration_number)},
        base64 = ${connection.escape(data.base64)},
        book_type = ${connection.escape(data.book_type)},
        book_id = ${connection.escape(data.book_id)},
        book_name = ${connection.escape(data.book_name)},
        book_author = ${connection.escape(data.book_author)},
        book_page = ${connection.escape(data.book_page)},
        book_ref =  ${connection.escape(data.book_ref)},
        book_title =  ${connection.escape(data.book_title)},
        book_create =  ${connection.escape(data.book_create)},
        book_price =  ${connection.escape(data.book_price)},
        book_start =  ${connection.escape(data.book_start)},
        category =  ${connection.escape(data.category)},
        sub_category =  ${connection.escape(data.sub_category)},
        book_date =  ${connection.escape(data.book_date)},
        book_isbn =  ${connection.escape(data.book_isbn)},
        pseudonym = ${connection.escape(data.pseudonym)},
        keyword =  ${connection.escape(keyword)}, 
        synopsis = ${connection.escape(data.synopsis)},
        printery = ${connection.escape(data.printery)},
        acquirement = ${connection.escape(data.acquirement)},
        start_date = ${connection.escape(data.start_date)},
        type_reference = ${connection.escape(data.type_reference)},
        reference = ${connection.escape(data.reference)},
        book_language = ${connection.escape(data.book_language)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE book_table_uuid = ${connection.escape(data.book_table_uuid)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.updateBookPermissionByType = function updateBookById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_book SET 
        permission = ${connection.escape(data.permission)}
        WHERE category = ${connection.escape(data.category)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteBookById = function deleteBookById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]
      }.tb_book WHERE book_table_uuid = ${connection.escape(
        data.book_table_uuid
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

Task.getBookCategoryBy = function getBookCategoryBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT tb1.category, COUNT(tb1.category) AS count_category FROM ${db["base"]}.tb_book AS tb1 
        GROUP BY tb1.category ORDER BY tb1.category ASC`;

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getBookImportBy = function getBookImportBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT tb1.book_date, tb1.book_name, tb1.category, tb1.sub_category, tb1.book_author, tb1.pseudonym, tb1.keyword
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

Task.getBookLanguageImportBy = function getBookLanguageImportBy(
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

Task.getBookTypeImportBy = function getBookTypeImportBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.book_date,
        tb1.registration_number, 
        tb1.book_name, 
        tb1.book_id, 
        tb1.book_type, 
        tb1.book_isbn  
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
Task.getBookReportBy = function getBookReportBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.book_author,
        tb1.pseudonym, 
        tb1.book_title, 
        tb1.book_name,
        tb1.keyword 
        FROM ${db["base"]}.tb_book AS tb1`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};
Task.getReportCardBy = function getReportCardBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.book_id,
        tb1.book_name,
        tb1.book_title, 
        tb1.book_author,
        tb1.pseudonym,
        tb1.catalog_card,
        tb1.author_card,
        tb1.title_card 
        FROM ${db["base"]}.tb_book AS tb1`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.updateCatalogCardById = function updateCatalogCardById(data, connection) {
  return new Promise((resolve, reject) => {
    const updatePromises = data.map((book) => {
      let sql = `UPDATE ${db["base"]}.tb_book SET 
          catalog_card = ${connection.escape(book.catalog_card)},
          author_card = ${connection.escape(book.author_card)},
          title_card = ${connection.escape(book.title_card)}
          WHERE book_table_uuid = ${connection.escape(book.book_table_uuid)}`;

      return new Promise((resolveInner, rejectInner) => {
        connection.query(sql, (err, res) => {
          if (err) {
            rejectInner(err);
          } else {
            resolveInner(res);
          }
        });
      });
    });

    Promise.all(updatePromises)
      .then((results) => {
        resolve({ data: results, require: true });
      })
      .catch((err) => {
        reject({ data: [], require: false, err: err });
      });
  });
};

Task.getReportCardBy = function getReportCardBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.book_id,
        tb1.book_name,
        tb1.book_title, 
        tb1.book_author,
        tb1.pseudonym,
        tb1.catalog_card,
        tb1.author_card,
        tb1.title_card 
        FROM ${db["base"]}.tb_book AS tb1`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getCountBookBy = function getCountBookBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT  FORMAT(COUNT(tb1.book_table_uuid), 0) AS book, FORMAT(SUM(tb1.author_card), 0) AS author_card, FORMAT(SUM(tb1.catalog_card), 0) AS catalog_card,
        FORMAT(SUM(tb1.title_card), 0) AS title_card, FORMAT(COUNT(CASE WHEN tb1.book_language = 0 THEN 1 END), 0) AS book_th,
        FORMAT(COUNT(CASE WHEN tb1.book_language = 1 THEN 1 END), 0) AS book_en, FORMAT(COUNT(CASE WHEN tb1.book_type = 1 THEN 1 END), 0) as type_book,
        FORMAT(COUNT(CASE WHEN tb1.book_type = 2 THEN 1 END), 0) as type_journal, FORMAT(COUNT(CASE WHEN tb1.book_type = 3 THEN 1 END), 0) as type_av_materials
        FROM ${db["base"]}.tb_book AS tb1`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getBookLanguageImportBy = function getBookLanguageImportBy(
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

Task.getCountBookImportBy = function getCountBookImportBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT FORMAT(COUNT(tb1.book_table_uuid), 0) AS book_import FROM ${db["base"]}.tb_book AS tb1 
        WHERE DATE_FORMAT(tb1.book_date, '%Y-%m') = '${data.year_month}'`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getImportBookByYear = function getImportBookByYear(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT category, FORMAT(COUNT(tb1.book_table_uuid), 0) AS book_import, DATE_FORMAT(tb1.book_date, '%m') AS month FROM ${db["base"]}.tb_book AS tb1 
        WHERE DATE_FORMAT(tb1.book_date, '%Y') = '${data.year}'
        GROUP BY tb1.category, month ORDER BY tb1.category, DATE_FORMAT(tb1.book_date, '%m') ASC`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getCountBookByCategory = function getCountBookByCategory(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT category, FORMAT(COUNT(tb1.book_table_uuid), 0) AS count_book
        FROM ${db["base"]}.tb_book AS tb1 
        GROUP BY tb1.category
        ORDER BY tb1.category ASC`;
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
