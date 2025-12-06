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

    buttons.forEach(button => {
        const buttonType = button.className;
        const buttonContent = button.innerHTML;
        
        button.addEventListener('click', function(event){
            alert(buttonType);
            alert(buttonContent);
            operate(buttonType, buttonContent);
        });
    });
}

// start of program
let nNumber1 = null;
let nNumber2 = null;
let nCurrentAnswer = null;
let cOperator = null;

main();