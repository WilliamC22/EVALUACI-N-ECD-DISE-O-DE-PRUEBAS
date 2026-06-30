function buscarUsuario(lista, id, algoritmoBusqueda) {
    const indice = algoritmoBusqueda(lista, id);

    if (indice === -1) {
        return "Usuario no encontrado";
    }

    return `Usuario encontrado en posición ${indice}`;
}

module.exports = { buscarUsuario };