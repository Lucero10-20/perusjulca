const express = require('express');

const mysql=require("mysql2");
const app = express()
app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/js", express.static(__dirname + "/js"));

let conexion = mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env["BASE DE DATOS MYSQL"],
    user: process.env["USUARIO MYSQL"],
    password: process.env["CONTRASEÑA DE MYSQL"]
});
console.log("VARIABLES MYSQL:", {
    host: !!process.env.MYSQLHOST,
    database: !!process.env.MYSQL_DATABASE,
    user: !!process.env.MYSQLUSER,
    password: !!process.env.MYSQLPASSWORD,
    port: !!process.env.MYSQLPORT
});
console.log("Host:", process.env.MYSQLHOST);
console.log("Base de datos:", process.env["BASE DE DATOS MYSQL"]);
console.log("Usuario:", process.env["USUARIO MYSQL"]);
console.log("Puerto:", process.env.MYSQLPORT);
console.log("Contraseña configurada:", !!process.env["CONTRASEÑA DE MYSQL"]);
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
conexion.query(registrar, function(error){
    if (error) {
    console.error("Error al guardar:", error);
    return res.status(500).send("Error al guardar los datos en la base de datos.");
    }
    }else{
        //console.log("Datos almacenados correctamente");
        res.send(`
            <script>
                alert("Datos enviados correctamente");
                window.location.href="/";
            </script>
            `);
    }
});
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor creado correctamente en el puerto " + PORT);
});
