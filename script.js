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

// start of program
let nNumber1;
let nNumber2;
let cOperator;

