const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let expression = "";
let lastAnswer = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "AC") {
            expression = "";
            expressionDisplay.innerText = "";
            resultDisplay.innerText = "0";
        }

        else if (value === "C") {
            expression = "";
            expressionDisplay.innerText = "";
        }

        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            expressionDisplay.innerText = expression;
        }

        else if (value === "ANS") {
            expression += lastAnswer;
            expressionDisplay.innerText = expression;
        }

        else if (value === "=") {
            try {
                let evalExp = expression
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-")
                    .replace(/%/g, "/100");

                lastAnswer = eval(evalExp);
                resultDisplay.innerText = lastAnswer;
            } catch {
                resultDisplay.innerText = "Error";
            }
        }

        else {
            expression += value;
            expressionDisplay.innerText = expression;
        }
    });
});
