// @ts-nocheck
const busquedaBinaria = require('../src/busquedaBinaria');

describe('Pruebas del algoritmo de búsqueda binaria', () => {

    it('Debe encontrar un elemento existente', () => {
        const lista = [1,3,5,7,9,11];
        expect(busquedaBinaria(lista,7)).toBe(3);
    });

    it('Debe devolver -1 cuando el elemento no existe', () => {
        const lista = [1,3,5,7,9,11];
        expect(busquedaBinaria(lista,4)).toBe(-1);
    });

    it('Debe encontrar el primer elemento', () => {
        const lista = [2,4,6,8,10];
        expect(busquedaBinaria(lista,2)).toBe(0);
    });

    it('Debe encontrar el último elemento', () => {
        const lista = [2,4,6,8,10];
        expect(busquedaBinaria(lista,10)).toBe(4);
    });

    it('Debe devolver -1 si la lista está vacía', () => {
        expect(busquedaBinaria([],5)).toBe(-1);
    });

});