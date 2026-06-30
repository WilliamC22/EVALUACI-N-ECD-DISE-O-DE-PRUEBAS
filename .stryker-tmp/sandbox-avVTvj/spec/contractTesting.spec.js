// @ts-nocheck
const Ajv = require("ajv");
const busquedaBinaria = require("../src/busquedaBinaria");

describe("Contract Testing con AJV", () => {
  const ajv = new Ajv();

  const contratoEntrada = {
    type: "object",
    properties: {
      lista: {
        type: "array",
        items: { type: "number" }
      },
      objetivo: { type: "number" }
    },
    required: ["lista", "objetivo"],
    additionalProperties: false
  };

  const validarEntrada = ajv.compile(contratoEntrada);

  it("Debe validar que la entrada cumpla el contrato definido", () => {
    const entrada = {
      lista: [1, 2, 3, 4, 5],
      objetivo: 3
    };

    expect(validarEntrada(entrada)).toBeTrue();
  });

  it("Debe rechazar entradas inválidas", () => {
    const entradaInvalida = {
      lista: "no es una lista",
      objetivo: 3
    };

    expect(validarEntrada(entradaInvalida)).toBeFalse();
  });

  it("Debe ejecutar la búsqueda solo si el contrato es válido", () => {
    const entrada = {
      lista: [1, 2, 3, 4, 5],
      objetivo: 4
    };

    if (validarEntrada(entrada)) {
      const resultado = busquedaBinaria(entrada.lista, entrada.objetivo);
      expect(resultado).toBe(3);
    }
  });
});