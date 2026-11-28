const express = require('express');

const mysql=require("mysql2");
const app = express()
app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/js", express.static(__dirname + "/js"));

let conexion=mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQL_DATABASE || process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
});
conexion.connect(function(error){
    if (error) {
        console.log("Error de conexión:", error.message);
    } else {
        console.log("Conectado a MySQL");
    }
});
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:false}))

app.get('/', function(req, res){
  res.sendFile(__dirname + '/index.html')
})
app.post('/validar', function(req, res){
  const datos=req.body;
  console.log(datos);
  let nombres=datos.nombres;
  let celular=datos.celular;
  let correo=datos.correo;
  let mensaje=datos.mensaje;

  let registrar= "INSERT INTO info (nombres, celular, correo, mensaje) VALUES ('"+nombres+"','"+celular+"','"+correo+"','"+mensaje+"')"
conexion.query(registrar, [nombres, celular, correo, mensaje], function(error){
    if (error) {
        console.log(error);
        return res.send("Error al guardar los datos");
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
})
