// @ts-nocheck
const fc = require('fast-check');
const busquedaBinaria = require('../src/busquedaBinaria');

describe('Property Based Testing', () => {

    it('Siempre debe encontrar correctamente un elemento existente', () => {

        fc.assert(
            fc.property(
                fc.array(fc.integer(), { minLength: 1, maxLength: 50 }),
                (lista) => {

                    lista.sort((a, b) => a - b);

                    const indice = Math.floor(lista.length / 2);

                    const objetivo = lista[indice];

                    return busquedaBinaria(lista, objetivo) !== -1;
                }
            )
        );

    });

});