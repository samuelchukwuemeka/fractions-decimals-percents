// Copyright 2018 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// www.samdomforpeace.com
// www.samdomforpeace.appspot.com
// www.chukwuemeka-samuel.appspot.com
// www.fractions-decimals-percents.appspot.com

"use strict";

// Add, Subtract, Multiply, and Divide Decimals
document.getElementById("addSubtractMultiplyDivideDecimals").addEventListener("submit", addSubtractMultiplyDivideDecimals);
function addSubtractMultiplyDivideDecimals(event) {
    event.preventDefault();
    event.stopPropagation();

    var operationsDecimals = document.getElementById("operationsDecimals").value,
        answerOperationsDecimals;
        
    
    answerOperationsDecimals = math.eval(operationsDecimals);
        
document.getElementById("answerOperationsDecimals").value = answerOperationsDecimals;
}


// Round Decimals
document.getElementById("roundDecimals").addEventListener("submit", roundDecimals);
function roundDecimals(event) {
    event.preventDefault();
    event.stopPropagation();

    var decimal = parseFloat(document.getElementById("decimal").value, 10) || 0,
        roundValue = parseFloat(document.getElementById("roundValue").value, 10) || 0,
        roundType = document.getElementById("roundType").value,
        roundedDecimals;
    
        if (roundType === "decimalPlaces") {
            roundedDecimals = math.round(decimal, roundValue);
        }
        else if(roundType === "ceiling"){
            roundedDecimals = math.ceil(decimal);
        }
        else if(roundType === "flooring"){
            roundedDecimals = math.floor(decimal);
        }
        else if(roundType === "fix"){
            roundedDecimals = math.fix(decimal);
        }
        else if(roundType === "significantDigits"){
            roundedDecimals = math.format(decimal, {precision: roundValue});
        }
        else if(roundType === "scientificNotation"){
            roundedDecimals = math.format(decimal, {notation: 'exponential'});
        }
        else if(roundType === "engineeringNotation"){
            roundedDecimals = math.format(decimal, {notation: 'engineering'});
        }
            
document.getElementById("roundedDecimals").value = roundedDecimals;
}

