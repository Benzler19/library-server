const { Pool } = require("pg");
const databaseName = "library_db";

const pool = new Pool({
    user: "tadev",
    password: "admindev",
    database: databaseName,
    host: "183.88.214.11",
    port: 5432,
});

const connect = () => {
    return new Promise((resolve, reject) => {
        pool.connect((err, client, release) => {
            if (err) {
                reject(err);
            } else {
                resolve({ client, release });
            }
        });
    });
};

module.exports = (req, res, next) => {
    req.postgres = {
        useConnection: async (body) => {
            try {
                const { client, release } = await connect();
                body(
                    client,
                    (response) => {
                        release();
                        res.success(response);
                    },
                    (err) => {
                        release();
                        res.error(err);
                    }
                );
            } catch (err) {
                res.error(err);
            }
        },
        useTransaction: async (body) => {
            try {
                const { client, release } = await connect();
                await client.query("BEGIN");
                body(
                    client,
                    async (response) => {
                        await client.query("COMMIT");
                        release();
                        res.success(response);
                    },
                    async (err) => {
                        await client.query("ROLLBACK");
                        release();
                        res.error(err);
                    }
                );
            } catch (err) {
                res.error(err);
            }
        },
    };
    next();
};

