function busquedaBinaria(lista, objetivo) {
  let izquierda = 0;
  let derecha = lista.length - 1;

  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);

    if (lista[medio] === objetivo) {
      return medio;
    }

    if (lista[medio] < objetivo) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }

  return -1;
}

module.exports = busquedaBinaria;