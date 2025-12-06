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
        return ("Math Error!");
    }
    else{
        return(nNumber1 / nNumber2);
    }
}

function operate(nNumber1, nNumber2, cOperator){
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


function main(){
    const buttons = document.querySelectorAll('button');
    const calculatorDisplay = document.querySelector('display');
    let currentVariable = 1;

    buttons.forEach(button => {
         let buttonType = button.className;
         let buttonContent = button.innerHTML;
        
        button.addEventListener('click', function(event){
            if (buttonType == "calculatorButton"){
                if (currentVariable == 1){
                    if (nNumber1 == undefined){
                        nNumber1 = Number(buttonContent);
                    }
                    else{
                        nNumber1 *= 10;
                        nNumber1 += Number(buttonContent);
                    }
                    currentDisplay = nNumber1;
                }
                else{
                    if (nNumber2 == undefined){
                        nNumber2 = Number(buttonContent);
                    }
                    else{
                        nNumber2 *= 10;
                        nNumber2 += Number(buttonContent);
                    }
                    currentDisplay = nNumber2;
                } 
            }
        });
    });
}

// start of program
let nNumber1 = undefined;
let nNumber2 = undefined;
let nCurrentAnswer = undefined;
let cOperator = undefined;

main();