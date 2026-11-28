
const express = require('express');
const mysql = require("mysql2");
const app = express();

app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/js", express.static(__dirname + "/js"));

const dbConfig = {
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQL_DATABASE || process.env.MYSQLDATABASE || "railway",
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
};

console.log("VERSION NUEVA - config:", {
    host: dbConfig.host,
    port: dbConfig.port,
    database: dbConfig.database,
    user: dbConfig.user,
    tienePassword: !!dbConfig.password
});

const conexion = mysql.createConnection(dbConfig);

conexion.connect(function (error) {
    if (error) {
        console.log("Error de conexión:", error.message);
    } else {
        console.log("Conectado a MySQL");
    }
});

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', function (req, res) {
    res.sendFile(__dirname + '/index.html');
});

app.post('/validar', function (req, res) {
    const { nombres, celular, correo, mensaje } = req.body;
    const registrar = "INSERT INTO info (nombres, celular, correo, mensaje) VALUES (?, ?, ?, ?)";

    conexion.query(registrar, [nombres, celular, correo, mensaje], function (error) {
        if (error) {
            console.log(error);
            return res.send("Error al guardar los datos: " + error.message);
        }
        res.send(`
            <script>
                alert("Datos enviados correctamente");
                window.location.href="/";
            </script>
        `);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log("Servidor corriendo en puerto " + PORT);
});
