import { describe, it, expect } from "@jest/globals"
import ServiceCalc from "../src/services/calculadora.js"

describe("Teste adição", () => {
    it("Teste com negativo", () => {
        const teste = ServiceCalc.Somar(5, -10)
        expect(teste).toBe(-5)
    })

    it("Teste com negativo 2", () => {
        const teste = ServiceCalc.Somar(-10,5)
        expect(teste).toBe(-5)
    })
    it("Teste com 0", () => {
        const teste = ServiceCalc.Somar(5, 0)
        expect(teste).toBe(5)
    })
    it("Teste com decimal", () => {
        const teste = ServiceCalc.Somar(5, 1.5)
        expect(teste).toBe(6.5)
    })

})
describe("Teste subtracao", () => {
    it("Teste com negativo", () => {
        const teste = ServiceCalc.Subtrair(5, -10)
        expect(teste).toBe(15)
    })

    it("Teste com negativo 2", () => {
        const teste = ServiceCalc.Subtrair(-10,5)
        expect(teste).toBe(-15)
    })
    it("Teste com 0", () => {
        const teste = ServiceCalc.Subtrair(5, 0)
        expect(teste).toBe(5)
    })
    it("Teste com decimal", () => {
        const teste = ServiceCalc.Subtrair(5, 1.5)
        expect(teste).toBe(3.5)
    })

})
describe("Teste mult", () => {
    it("Teste com negativo", () => {
        const teste = ServiceCalc.Multiplicar(5, -2)
        expect(teste).toBe(-10)
    })

    it("Teste com negativo 2", () => {
        const teste = ServiceCalc.Multiplicar(-2,5)
        expect(teste).toBe(-10)
    })
    it("Teste com 0", () => {
        const teste = ServiceCalc.Multiplicar(5, 0)
        expect(teste).toBe(0)
    })
    it("Teste com decimal", () => {
        const teste = ServiceCalc.Multiplicar(5, 1.5)
        expect(teste).toBe(7.5)
    })

})
describe("Teste div", () => {
    it("Teste com negativo", () => {
        const teste = ServiceCalc.Dividir(5, -2)
        expect(teste).toBe(-2.5)
    })

    it("Teste com negativo 2", () => {
        const teste = ServiceCalc.Dividir(-2,5)
        expect(teste).toBe(-0.4)
    })
    it("Teste com 0", () => {
        const teste = ServiceCalc.Dividir(5, 0)
        expect(teste).toBe(Infinity)
    })
    it("Teste com decimal", () => {
        const teste = ServiceCalc.Dividir(5, 1.5)
        expect(teste).toBe(3.333333333)
    })

})
