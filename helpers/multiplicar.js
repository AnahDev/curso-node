const fs = require("fs");
const colors = require("colors");

const crearFile = async (n = 5, listar = false, hasta = 10) => {
  try {
    let salida = "";
    let consola = "";

    for (let i = 1; i <= hasta; i++) {
      salida += `${n} * ${i} = ${n * i} \n`;

      consola += `${n} ${colors.blue("*")} ${i} ${colors.blue("=")} ${
        n * i
      } \n`;
    }

    if (listar) {
      console.log("===========================".rainbow.bold);
      console.log("Tabla del: ".rainbow.bold, colors.blue(n));
      console.log("===========================".rainbow.bold);
      console.log(consola);
    }

    fs.writeFileSync(`./salida/tabla- ${n}.txt`, salida);
    //   console.log("File created!");
    return `tabla- ${n}.txt`;
  } catch (err) {
    throw err;
  }
};

module.exports = {
  crearFile,
};
