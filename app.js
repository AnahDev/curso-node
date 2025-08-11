const { crearFile } = require("./helpers/multiplicar");
const argv = require("./yargs/yargs");

// console.log("process.argv:", process.argv);
// console.log("Valor completo argv:", argv);
// console.log("Valor de base:", argv.base);

console.clear();
crearFile(argv.base, argv.listar, argv.hasta)
  .then((nombreArchivo) => console.log(nombreArchivo.inverse, "creado"))
  .catch((err) => console.log(err));
