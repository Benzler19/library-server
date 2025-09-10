const db = require('../../configs/db.json')

const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.generateLastCodeby = function generateLastCodeby(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT CONCAT(${connection.escape(data.lastcode)}, LPAD(IFNULL(MAX(CAST(SUBSTRING(${(data.code)},${(data.lastcode.length + 1)},${data.digit}) AS SIGNED)),0) + 1,${data.digit},0)) AS last_code 
            FROM ${data.db_name}.${data.tb_name}
            WHERE ${data.code} LIKE (${connection.escape(`${data.lastcode}%`)}) 
            `
    
        connection.query(sql, function (err, res) {
            if (err) {
                reject({ data: '', require: false, err: err })
            } else {
                resolve({ data: res[0].last_code, require: true })
            }
        }) 
    })
}
module.exports = Task;