const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");
const { option, number } = require("yargs");

// Versión simple para yargs v18
const argv = yargs(hideBin(process.argv))
  .option("b", {
    alias: "base",
    type: "number",
    demandOption: true,
    describe: "Es la base de la tabla de multiplicar",
  })
  .option("l", {
    alias: "listar",
    type: "boolean",
    // demandOption: true,
    default: false,
    describe: "Muestra la tabla en consola",
  })
  .option("h", {
    alias: "hasta",
    type: "number",
    default: 10,
    describe: "Numero hasta donde quieres la tabla",
  })
  .check((argv, options) => {
    if (isNaN(argv.b)) {
      throw "La base tiene que ser un número";
    } else if (isNaN(argv.h)) {
      throw " -h tiene que ser un número";
    } else if (argv.b < 1) {
      throw "La base tiene que ser mayor a 1";
    } else if (argv.h < 1) {
      throw " -h tiene que ser mayor a 1";
    } else if (argv.h < argv.b) {
      throw " -h  tiene que ser mayor o igual a la base";
    }
    return true;
  }).argv;

module.exports = argv;
