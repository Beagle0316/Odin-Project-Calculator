function add(nNumber1, nNumber2){
    return(nNumber1 + nNumber2);
}

function subtract(nNumber1, nNumber2){
    return(nNumber1 - nNumber2);
}

function multiply(nNumber1, nNumber2){
    return(nNumber1 * nNumber2);
}

function divide(nNumber1, nNumber2){
    if (nNumber2 == 0){
        return ("Math Error");
    }
    else{
        return(nNumber1 / nNumber2);
    }
}

function operate(nNumber1, nNumber2, cOperator){
    if (nNumber2 == null){
        return ("Math Error");
    }
    else{
        switch (cOperator){
            case '+':
                return add(nNumber1, nNumber2);
            case '-':
                return subtract(nNumber1, nNumber2);
            case '*':
                return multiply(nNumber1, nNumber2);
            case '/':
                return divide(nNumber1, nNumber2);
        }
    }
}


function main(){
    const buttons = document.querySelectorAll('button');
    const calculatorDisplay = document.querySelector('.display');
    let currentVariable = 0;

    buttons.forEach(button => {
         let buttonType = button.className;
         let buttonContent = button.innerHTML;
        
        button.addEventListener('click', function(){
            if (buttonType == "calculatorButton"){
                if (currentVariable == 0){
                    if (nNumber1 == null){
                        nNumber1 = Number(buttonContent);
                        calculatorDisplay.innerHTML = buttonContent;
                    }
                    else{
                        nNumber1 *= 10;
                        nNumber1 += Number(buttonContent);
                        calculatorDisplay.innerHTML += buttonContent;
                    }
                }
                else{
                    if (nNumber2 == null){
                        nNumber2 = Number(buttonContent);
                    }
                    else{
                        nNumber2 *= 10;
                        nNumber2 += Number(buttonContent);
                    }
                    calculatorDisplay.innerHTML += buttonContent;
                } 
            }
            else if (buttonType == "operator"){
                if (currentVariable == 0){
                    currentVariable = 1;
                    cOperator = buttonContent;
                    calculatorDisplay.innerHTML += cOperator;
                }
                else{
                    nCurrentAnswer = operate(nNumber1, nNumber2, cOperator).toFixed(2);
                    nNumber1 = nCurrentAnswer;
                    nNumber2 = null;
                    cOperator = buttonContent;
                    if (nCurrentAnswer != "Math Error"){
                        calculatorDisplay.innerHTML = nCurrentAnswer + cOperator;
                    }
                    else{
                        calculatorDisplay.innerHTML = nCurrentAnswer; 
                    }
                }
            }
            else if (buttonType == "equals"){
                nCurrentAnswer = operate(nNumber1, nNumber2, cOperator).toFixed(2);
                nNumber1 = nCurrentAnswer;
                nNumber2 = null;
                currentVariable = 0;
                calculatorDisplay.innerHTML = nCurrentAnswer;
            }
            else{
                currentVariable = 0;
                nNumber1 = null;
                nNumber2 = null;
                nCurrentAnswer = null;
                cOperator = null;
                calculatorDisplay.innerHTML = 0;
            }
        });
    });
}

// start of program
let nNumber1 = null;
let nNumber2 = null;
let nCurrentAnswer = null;
let cOperator = null;

main();