const Task = function (task) {
  this.task = task.task;
};

const { Pool } = require('pg');

const pool = new Pool({
  user: 'tadev',
  host: '183.88.214.11',
  database: 'library_db',
  password: 'admindev',
  port: 5432,
});


Task.getDoorFirstBy = function (data) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT *
      FROM public.vm_acc_person_firstopen 
    `;
    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true }); 
      }
    });
  });
};

Task.getDoorLastBy = function (data) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT *
      FROM public.vm_acc_person_lastaddr 
    `;
    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true }); 
      }
    });
  });
};

Task.getDoorFirstInBy = function (data) {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT *
      FROM public.vm_acc_firstin_lastout;
    `;

    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true });
      }
    });
  });
};

Task.getDoorFirstOpenBy = function (data) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT *
      FROM public.vm_acc_firstopen 
    `;
    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true }); 
      }
    });
  });
};

Task.getPersPerson = function (data) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT *
      FROM public.vm_pers_person 
    `;
    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true }); 
      }
    });
  });
};

Task.getPersPersonByDateRange = function (data) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT *
      FROM public.vm_pers_person 
      WHERE (first_in_time + INTERVAL '7 hours')::date BETWEEN '${data.start_date}'::date AND '${data.end_date}'::date
    `;                   
    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true }); 
      }
    });
  });
};

Task.getPersPersonLatestBy = function (data) {
  return new Promise((resolve, reject) => {
    let sql = `
      SELECT *
      FROM public.vm_pers_person 
      ORDER BY first_in_time DESC LIMIT 15
    `;                   
    pool.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res.rows, require: true }); 
      }
    });
  });
};


module.exports = Task;
