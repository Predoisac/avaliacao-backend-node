class ServiceCalc {
    Somar(num1, num2) {
        return num1 + num2
    }

    Subtrair(num1, num2) {
        return num1 - num2
    }

    Multiplicar(num1, num2) {
        return num1 * num2
    }

    Dividir(num1, num2) {
        return num1 / num2
    }
    
    Potencia(num1, num2) {
        return num1 ** num2
    }

    Racionar(num1, num2) {
        return num1 ** (1/num2)
    }
}

export default new ServiceCalc()