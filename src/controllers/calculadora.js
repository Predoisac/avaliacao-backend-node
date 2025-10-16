
import ServiceCalc from "../services/calculadora.js"

class ControllerCalc {

    Operacoes(res, req) {
        res.status(200).send("Operações disponiveis: /adicao, /subtracao, /multiplicacao, / divisao, /potencia, /raiz")
    }

    Adicao(req, res) {
        try {
            const num1 = req.body.num1;
            const num2 = req.body.num2;
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error("favor so numero");
            }
            const result = ServiceCalc.Somar(num1, num2);
            res.status(200).send(num1 + " + " + num2 + " = " + result)
        } catch (error) {
            res.status(500).send({
                msg: error.message,
                data: null,
                error: null
            })

        }
    }
    Subtracao(req, res) {
        try {
            const num1 = req.body.num1;
            const num2 = req.body.num2;
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error("favor so numero");
            }
            const result = ServiceCalc.Subtrair(num1, num2);
            res.status(200).send(num1 + " - " + num2 + " = " + result)
        } catch (error) {
            res.status(500).send({
                msg: error.message,
                data: null,
                error: null
            })

        }
    }
    Multiplicacao(req, res) {
        try {
            const num1 = req.body.num1;
            const num2 = req.body.num2;
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error("favor so numero");
            }
            const result = ServiceCalc.Multiplicar(num1, num2);
            res.status(200).send(num1 + " x " + num2 + " = " + result)
        } catch (error) {
            res.status(500).send({
                msg: error.message,
                data: null,
                error: null
            })

        }
    }
    Divisao(req, res) {
        try {
            const num1 = req.body.num1;
            const num2 = req.body.num2;
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error("favor so numero");
            }
            const result = ServiceCalc.Dividir(num1, num2);
            res.status(200).send(num1 + " / " + num2 + " = " + result)
        } catch (error) {
            res.status(500).send({
                msg: error.message,
                data: null,
                error: null
            })

        }
    }
    Potencia(req, res) {
        try {
            const num1 = req.body.num1;
            const num2 = req.body.num2;
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error("favor so numero");
            }
            const result = ServiceCalc.Potencia(num1, num2);
            res.status(200).send(num1 + " ^ " + num2 + " = " + result)
        } catch (error) {
            res.status(500).send({
                msg: error.message,
                data: null,
                error: null
            })

        }
    }
    Raiz(req, res) {
        try {
            const num1 = req.body.num1;
            const num2 = req.body.num2;
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error("favor so numero");
            }
            const result = ServiceCalc.Racionar(num1, num2);
            res.status(200).send(num1 + " ^ " + num2 + " = " + result)
        } catch (error) {
            res.status(500).send({
                msg: error.message,
                data: null,
                error: null
            })
        }
    }
}

export default new ControllerCalc()