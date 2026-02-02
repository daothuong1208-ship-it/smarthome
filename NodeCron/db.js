const sql = require('mssql');

const config = {
    user: 'play123',
    password: 'misthy123',
    server: 'localhost',
    database: 'SmartHomeDB',
    options: {
        trustServerCertificate: true
    }
};

module.exports = sql.connect(config);
