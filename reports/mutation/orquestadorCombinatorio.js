const factores = {
  tipoUsuario: ["admin", "estudiante", "docente", "invitado"],
  navegador: ["Chrome", "Firefox", "Edge", "Opera"],
  sistema: ["Windows", "Linux", "macOS", "Android"],
  estadoCuenta: ["activa", "bloqueada", "suspendida", "pendiente"]
};

function calcularRiesgo(caso) {
  let riesgo = 0;
  if (caso.tipoUsuario === "admin") riesgo += 3;
  if (caso.estadoCuenta === "bloqueada" || caso.estadoCuenta === "suspendida") riesgo += 2;
  if (caso.sistema === "Android") riesgo += 1;
  return riesgo;
}

const casos = [];

factores.tipoUsuario.forEach(tipoUsuario => {
  factores.navegador.forEach(navegador => {
    factores.sistema.forEach(sistema => {
      factores.estadoCuenta.forEach(estadoCuenta => {
        const caso = { tipoUsuario, navegador, sistema, estadoCuenta };
        caso.riesgo = calcularRiesgo(caso);
        casos.push(caso);
      });
    });
  });
});

casos.sort((a, b) => b.riesgo - a.riesgo);

console.table(casos.slice(0, 10));