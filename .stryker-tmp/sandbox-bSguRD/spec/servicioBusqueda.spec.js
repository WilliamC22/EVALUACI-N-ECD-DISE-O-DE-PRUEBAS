// @ts-nocheck
const servicio = require('../src/servicioBusqueda');
const busquedaBinaria = require('../src/busquedaBinaria');

describe("Pruebas de integración con Jasmine y Spy personalizado", () => {

    it("Debe llamar al algoritmo de búsqueda binaria usando un spy", () => {
        const spyBusqueda = jasmine
            .createSpy("busquedaBinariaSpy")
            .and.callFake(busquedaBinaria);

        const lista = [1, 2, 3, 4, 5];
        const resultado = servicio.buscarUsuario(lista, 3, spyBusqueda);

        expect(spyBusqueda).toHaveBeenCalled();
        expect(spyBusqueda).toHaveBeenCalledWith(lista, 3);
        expect(resultado).toBe("Usuario encontrado en posición 2");
    });

    it("Debe devolver mensaje de usuario no encontrado", () => {
        const spyBusqueda = jasmine
            .createSpy("busquedaBinariaSpy")
            .and.returnValue(-1);

        const resultado = servicio.buscarUsuario([1, 2, 3], 9, spyBusqueda);

        expect(spyBusqueda).toHaveBeenCalled();
        expect(resultado).toBe("Usuario no encontrado");
    });

});