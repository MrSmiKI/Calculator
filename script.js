const display = document.getElementById('display');

let currentExpression = '';

let appendToDisplay = (value) => {
    currentExpression += value;
    display.value = currentExpression;
}

let clearDisplay = () => {
    currentExpression = '';
    display.value = '';
}

let calculate = () => {
    try{
        let expressionToEvaluate = currentExpression.replace(/x/g, '*');
        const result = eval(expressionToEvaluate);

        display.value = result;
        currentExpression = result.toString();
    }catch(e){
        display.value = "ERROR";
        currentExpression = '';
    }
}

