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

function clearCalculator(){
    nNumber1 = null;
    nNumber2 = null;
    cOperator = null;
    nCurrentAnswer = null;
    currentVariable = 0;
}

function clickEvent(buttonType, buttonContent){
    const calculatorDisplay = document.querySelector('.display');
    switch (buttonType){
        case "calculatorButton":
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
            else if (currentVariable == 1){
                if (nNumber2 == null){
                    nNumber2 = Number(buttonContent);
                }
                else{
                    nNumber2 *= 10;
                    nNumber2 += Number(buttonContent);
                }
                calculatorDisplay.innerHTML += buttonContent;
            } 
            else{
                clearCalculator();
                nNumber1 = Number(buttonContent);
                calculatorDisplay.innerHTML = buttonContent;
            }
            break;
    
        case "operator":
            if (cOperator == null || nNumber2 != null){
                if (currentVariable == 0){
                    currentVariable = 1;
                    cOperator = buttonContent;
                    calculatorDisplay.innerHTML += buttonContent;
                }
                else if (currentVariable == 1){
                    nCurrentAnswer = operate(nNumber1, nNumber2, cOperator);
                    if (nCurrentAnswer != "Math Error"){
                        nCurrentAnswer = nCurrentAnswer.toFixed(2);
                        cOperator = buttonContent;
                        nNumber1 = nCurrentAnswer;
                        nNumber2 = null;
                        calculatorDisplay.innerHTML = nCurrentAnswer + cOperator;
                    }
                    else{
                        currentVariable = 2;
                        calculatorDisplay.innerHTML = nCurrentAnswer;
                    }
                }
            }
            break;
    
    
        case "equals":
            if (currentVariable == 1){
                nCurrentAnswer = operate(nNumber1, nNumber2, cOperator);
                if (nCurrentAnswer != "Math Error"){
                    nCurrentAnswer = nCurrentAnswer.toFixed(2);
                }
                calculatorDisplay.innerHTML = nCurrentAnswer;
                currentVariable = 2;
            }
        
            break;
        
    
        case "clear": 
            clearCalculator();
            calculatorDisplay.innerHTML = 0;
    }
}
function main(){
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        let buttonType = button.className;
        let buttonContent = button.innerHTML;   
        button.addEventListener('click', function(){
            clickEvent(buttonType, buttonContent)
        });
        button.addEventListener('mouseover', function(){
            button.style.filter = "brightness(50%)";
        });
        button.addEventListener('mouseout', function(){
            button.style.filter = "brightness(1)";
        });
    });
}

// start of program
let nNumber1 = null;
let nNumber2 = null;
let nCurrentAnswer = null;
let cOperator = null;
let currentVariable = 0;

main();