// Copyright 2018 - Samuel Dominic Chukwuemeka (Samdom For Peace)
// www.samuelchukwuemeka.com
// www.chukwuemekasamuel.com
// www.samdomforpeace.com
// www.samdomforpeace.appspot.com
// www.chukwuemeka-samuel.appspot.com
// www.fractions-decimals-percents.appspot.com

"use strict";

//https://stackoverflow.com/questions/23575218/convert-decimal-number-to-fraction-in-javascript-or-closest-fraction
//By chowey
function decimal2Fraction(x, tolerance) {
    if (x < 0) x = -x;
    if (!tolerance) tolerance = 0.0001;
    var numerator = 1, denominator = 1;

    function iterate() {
        var R = numerator/denominator;
        if (Math.abs((R-x)/x) < tolerance) return;

        if (R < x) numerator++;
        else denominator++;
        iterate();
    }

    iterate();
    return [numerator, denominator];
}

// https://stackoverflow.com/questions/10015027/javascript-tofixed-not-rounding/23560569#23560569
//Answered by Shura
function round(n, digits) {
    if (digits === undefined) {
        digits = 0;
    }
    var multiplicator = Math.pow(10, digits);
    n = parseFloat((n * multiplicator).toFixed(11));
    return Math.round(n) / multiplicator;
}


// Percent-Proportions
// First
document.getElementById("percentProprtion1st").addEventListener("submit", percentProprtion1st);
function percentProprtion1st(event) {
    event.preventDefault();
    event.stopPropagation();

    var whole1st = parseFloat(document.getElementById("whole1st").value, 10) || 0,
        part1st = parseFloat(document.getElementById("part1st").value, 10) || 0,
        percent1st,
        result1st;
            
    percent1st = (100 * part1st) / whole1st;
    
    if(percent1st - Math.floor(percent1st) !== 0);{
        result1st = percent1st.toFixed(7);
    }
    if(percent1st - Math.floor(percent1st) === 0);{
        result1st = percent1st;
    }
        
document.getElementById("percent1st").value = result1st + "%";
}


// Second
document.getElementById("percentProprtion2nd").addEventListener("submit", percentProprtion2nd);
function percentProprtion2nd(event) {
    event.preventDefault();
    event.stopPropagation();

    var part2nd = parseFloat(document.getElementById("part2nd").value, 10) || 0,
        percent2nd = parseFloat(document.getElementById("percent2nd").value, 10) || 0,
        whole2nd,
        result2nd;
            
    whole2nd = (100 * part2nd) / percent2nd;
    
    if(whole2nd - Math.floor(whole2nd) !== 0);{
        result2nd = whole2nd.toFixed(7);
    }
    if(whole2nd - Math.floor(whole2nd) === 0);{
        result2nd = whole2nd;
    }
        
document.getElementById("whole2nd").value = result2nd;
}

// Third
document.getElementById("percentProprtion3rd").addEventListener("submit", percentProprtion3rd);
function percentProprtion3rd(event) {
    event.preventDefault();
    event.stopPropagation();

    var percent3rd = parseFloat(document.getElementById("percent3rd").value, 10) || 0,
        whole3rd = parseFloat(document.getElementById("whole3rd").value, 10) || 0,
        part3rd,
        result3rd;
            
    part3rd = (percent3rd * whole3rd) / 100;
    
    if(part3rd - Math.floor(part3rd) !== 0);{
        result3rd = part3rd.toFixed(7);
    }
    if(part3rd - Math.floor(part3rd) === 0);{
        result3rd = part3rd;
    }
        
document.getElementById("part3rd").value = result3rd;
}


// Fourth
document.getElementById("percentProprtion4th").addEventListener("submit", percentProprtion4th);
function percentProprtion4th(event) {
    event.preventDefault();
    event.stopPropagation();

    var percent4th = parseFloat(document.getElementById("percent4th").value, 10) || 0,
            fraction4th,
            part4th,
            whole4th,
            decimal4th;

    decimal4th = percent4th / 100;
            
    fraction4th = decimal2Fraction(decimal4th);

    part4th = parseFloat(fraction4th[0]);

    whole4th = parseFloat(fraction4th[1]);
    

    document.getElementById("part4th").value = part4th;
    document.getElementById("whole4th").value = whole4th;
    document.getElementById("decimal4th").value = decimal4th;
}


// Sales
// First
document.getElementById("sales1st").addEventListener("submit", sales1st);
function sales1st(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice1st = parseFloat(document.getElementById("initialPrice1st").value, 10) || 0,
        salesTax1st = parseFloat(document.getElementById("salesTax1st").value, 10) || 0,
        salesTaxAmount1st,
        sellingPrice1st,
        message1st;
        
        salesTaxAmount1st = (salesTax1st / 100) * initialPrice1st;
        
        sellingPrice1st = initialPrice1st + salesTaxAmount1st;
        
        message1st = salesTax1st + "% sales tax is $" + round(salesTaxAmount1st, 2).toFixed(2) + "<br>";
        message1st += "The selling price is $" + round(sellingPrice1st, 2).toFixed(2);
       
        document.getElementById("message1st").innerHTML = message1st;
}


// Second
document.getElementById("sales2nd").addEventListener("submit", sales2nd);
function sales2nd(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice2nd = parseFloat(document.getElementById("initialPrice2nd").value, 10) || 0,
        ask2nd = parseFloat(document.getElementById("ask2nd").value, 10) || 0,
        ask2ndUnit = document.getElementById("ask2ndUnit").value,
        askAmount2nd,
        sellingPrice2nd,
        message2nd;
        
        askAmount2nd = (ask2nd / 100) * initialPrice2nd;

        if (ask2ndUnit === "markup") {
            sellingPrice2nd = initialPrice2nd + askAmount2nd;
            message2nd = ask2nd + "% markup is " + "$" + round(askAmount2nd, 2).toFixed(2) + "<br>";
            message2nd += "The selling price is " + "$" + round(sellingPrice2nd, 2).toFixed(2);
        }

        if (ask2ndUnit === "discount") {
            sellingPrice2nd = initialPrice2nd - askAmount2nd;
            message2nd = ask2nd + "% discount is " + "$" + round(askAmount2nd, 2).toFixed(2) + "<br>";
            message2nd += "The sale price is " + "$" + round(sellingPrice2nd, 2).toFixed(2);
        }
       
        document.getElementById("message2nd").innerHTML = message2nd;
}


// Third
document.getElementById("sales3rd").addEventListener("submit", sales3rd);
function sales3rd(event) {
    event.preventDefault();
    event.stopPropagation();

    var sellingPrice3rd = parseFloat(document.getElementById("sellingPrice3rd").value, 10) || 0,
        salesTax3rd = parseFloat(document.getElementById("salesTax3rd").value, 10) || 0,
        salesTaxDecimal3rd,
        salesTaxAmount3rd,
        initialPrice3rd,
        message3rd;

        salesTaxDecimal3rd = salesTax3rd / 100;

        initialPrice3rd = sellingPrice3rd / (1 + salesTaxDecimal3rd);
        
        salesTaxAmount3rd = salesTaxDecimal3rd * initialPrice3rd;
        
        
        message3rd = "The initial price is $" + round(initialPrice3rd, 2).toFixed(2) + "<br>";
        message3rd += salesTax3rd + "% sales tax is $" + round(salesTaxAmount3rd, 2).toFixed(2);
       
        document.getElementById("message3rd").innerHTML = message3rd;
}


// Fourth
document.getElementById("sales4th").addEventListener("submit", sales4th);
function sales4th(event) {
    event.preventDefault();
    event.stopPropagation();

    var sellingPrice4th = parseFloat(document.getElementById("sellingPrice4th").value, 10) || 0,
        ask4th = parseFloat(document.getElementById("ask4th").value, 10) || 0,
        ask4thUnit = document.getElementById("ask4thUnit").value,
        askAmount4th,
        askDecimal4th,
        initialPrice4th,
        message4th;

        askDecimal4th = ask4th / 100;
        
        
        if (ask4thUnit === "markup") {
            initialPrice4th = sellingPrice4th / (1 + askDecimal4th);
            askAmount4th = askDecimal4th * initialPrice4th;
            message4th = "The initial price is " + "$" + round(initialPrice4th, 2).toFixed(2) + "<br>";
            message4th += ask4th + "% markup is " + "$" + round(askAmount4th, 2).toFixed(2);
        }

        if (ask4thUnit === "discount") {
            initialPrice4th = sellingPrice4th / (1 - askDecimal4th);
            askAmount4th = askDecimal4th * initialPrice4th;
            message4th = "The initial price is " + "$" + round(initialPrice4th, 2).toFixed(2) + "<br>";
            message4th += ask4th + "% discount is " + "$" + round(askAmount4th, 2).toFixed(2);
        }
       
        document.getElementById("message4th").innerHTML = message4th;
}


// Fifth
document.getElementById("sales5th").addEventListener("submit", sales5th);
function sales5th(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice5th = parseFloat(document.getElementById("initialPrice5th").value, 10) || 0,
        sellingPrice5th = parseFloat(document.getElementById("sellingPrice5th").value, 10) || 0,
        salesTaxAmount5th,
        salesTax5th,
        message5th;

        salesTaxAmount5th = sellingPrice5th - initialPrice5th;
        
        salesTax5th = (salesTaxAmount5th * 100) / initialPrice5th;
        
        
        
        message5th = "The sales tax is " + round(salesTax5th, 2) + "% <br>";
        message5th += round(salesTax5th, 2) + "% sales tax is $" + round(salesTaxAmount5th, 2).toFixed(2);
       
        document.getElementById("message5th").innerHTML = message5th;
}


// Sixth
document.getElementById("sales6th").addEventListener("submit", sales6th);
function sales6th(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice6th = parseFloat(document.getElementById("initialPrice6th").value, 10) || 0,
        sellingPrice6th = parseFloat(document.getElementById("sellingPrice6th").value, 10) || 0,
        askAmount6th,
        ask6th,
        message6th;
        
        
        if (sellingPrice6th > initialPrice6th) {
            askAmount6th = sellingPrice6th - initialPrice6th;        
            ask6th = (askAmount6th * 100) / initialPrice6th;
            message6th = "This transaction is a markup" + "<br>";
            message6th += "The markup is " + round(ask6th, 2) + "% <br>";
            message6th += round(ask6th, 2) + "% markup is $" + round(askAmount6th, 2).toFixed(2);
        }

        if (sellingPrice6th < initialPrice6th) {
            askAmount6th = initialPrice6th - sellingPrice6th;        
            ask6th = (askAmount6th * 100) / initialPrice6th;
            message6th = "This transaction is a discount" + "<br>";
            message6th += "The discount is " + round(ask6th, 2) + "% <br>";
            message6th += round(ask6th, 2) + "% discount is $" + round(askAmount6th, 2).toFixed(2);
        }
       
        document.getElementById("message6th").innerHTML = message6th;
}


// Seventh
document.getElementById("sales7th").addEventListener("submit", sales7th);
function sales7th(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice7th = parseFloat(document.getElementById("initialPrice7th").value, 10) || 0,
        ask7th = parseFloat(document.getElementById("ask7th").value, 10) || 0,
        ask7thUnit = document.getElementById("ask7thUnit").value,
        salesTax7th = parseFloat(document.getElementById("salesTax7th").value, 10) || 0,
        askAmount7th,
        salesTaxAmount7th,
        intermediatePrice7th,
        sellingPrice7th,
        message7th;
        
        askAmount7th = (ask7th / 100) * initialPrice7th;
        
        
        if (ask7thUnit === "markup") {
            intermediatePrice7th = initialPrice7th + askAmount7th;
            salesTaxAmount7th = (salesTax7th / 100) * intermediatePrice7th;
            sellingPrice7th = intermediatePrice7th + salesTaxAmount7th;
            message7th = ask7th + "% markup is " + "$" + round(askAmount7th, 2).toFixed(2) + "<br>";
            message7th += "The intermediate price is " + "$" + round(intermediatePrice7th, 2).toFixed(2) + "<br>";
            message7th += salesTax7th + "% sales tax is " + "$" + round(salesTaxAmount7th, 2).toFixed(2) + "<br>";
            message7th += "The selling price is " + "$" + round(sellingPrice7th, 2).toFixed(2);
        }

        if (ask7thUnit === "discount") {
            intermediatePrice7th = initialPrice7th - askAmount7th;
            salesTaxAmount7th = (salesTax7th / 100) * intermediatePrice7th;
            sellingPrice7th = intermediatePrice7th + salesTaxAmount7th;
            message7th = ask7th + "% discount is " + "$" + round(askAmount7th, 2).toFixed(2) + "<br>";
            message7th += "The intermediate price is " + "$" + round(intermediatePrice7th, 2).toFixed(2) + "<br>";
            message7th += salesTax7th + "% sales tax is " + "$" + round(salesTaxAmount7th, 2).toFixed(2) + "<br>";
            message7th += "The selling price is " + "$" + round(sellingPrice7th, 2).toFixed(2);
        }
       
        document.getElementById("message7th").innerHTML = message7th;
}


// Eighth
document.getElementById("sales8th").addEventListener("submit", sales8th);
function sales8th(event) {
    event.preventDefault();
    event.stopPropagation();

    var sellingPrice8th = parseFloat(document.getElementById("sellingPrice8th").value, 10) || 0,
        ask8th = parseFloat(document.getElementById("ask8th").value, 10) || 0,
        ask8thUnit = document.getElementById("ask8thUnit").value,
        salesTax8th = parseFloat(document.getElementById("salesTax8th").value, 10) || 0,
        askDecimal8th,
        salesTaxDecimal8th,
        initialPrice8th,
        askAmount8th,
        salesTaxAmount8th,
        intermediatePrice8th,
        message8th;
        
        askDecimal8th = ask8th / 100;
        
        salesTaxDecimal8th = salesTax8th / 100;
        
                        
        if (ask8thUnit === "markup") {
            initialPrice8th = sellingPrice8th / ((1 + salesTaxDecimal8th) * (1 + askDecimal8th));
            askAmount8th = askDecimal8th * initialPrice8th;
            intermediatePrice8th = initialPrice8th + askAmount8th;
            salesTaxAmount8th = (salesTax8th / 100) * intermediatePrice8th;
            sellingPrice8th = intermediatePrice8th + salesTaxAmount8th;
            message8th = "The initial price is " + "$" + round(initialPrice8th, 2).toFixed(2) + "<br>";
            message8th += ask8th + "% markup is " + "$" + round(askAmount8th, 2).toFixed(2) + "<br>";
            message8th += "The intermediate price is " + "$" + round(intermediatePrice8th, 2).toFixed(2) + "<br>";
            message8th += salesTax8th + "% sales tax is " + "$" + round(salesTaxAmount8th, 2).toFixed(2);
        }

        if (ask8thUnit === "discount") {
            initialPrice8th = sellingPrice8th / ((1 + salesTaxDecimal8th) * (1 - askDecimal8th));
            askAmount8th = askDecimal8th * initialPrice8th;
            intermediatePrice8th = initialPrice8th - askAmount8th;
            salesTaxAmount8th = (salesTax8th / 100) * intermediatePrice8th;
            message8th = "The initial price is " + "$" + round(initialPrice8th, 2).toFixed(2) + "<br>";
            message8th += ask8th + "% discount is " + "$" + round(askAmount8th, 2).toFixed(2) + "<br>";
            message8th += "The intermediate price is " + "$" + round(intermediatePrice8th, 2).toFixed(2) + "<br>";
            message8th += salesTax8th + "% sales tax is " + "$" + round(salesTaxAmount8th, 2).toFixed(2);
        }
       
        document.getElementById("message8th").innerHTML = message8th;
}


// Ninth
document.getElementById("sales9th").addEventListener("submit", sales9th);
function sales9th(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice9th = parseFloat(document.getElementById("initialPrice9th").value, 10) || 0,
        ask9th = parseFloat(document.getElementById("ask9th").value, 10) || 0,
        ask9thUnit = document.getElementById("ask9thUnit").value,
        sellingPrice9th = parseFloat(document.getElementById("sellingPrice9th").value, 10) || 0,
        askAmount9th,
        intermediatePrice9th,
        salesTaxAmount9th,
        salesTax9th,
        message9th;
        
        askAmount9th = (ask9th / 100) * initialPrice9th;
        
        
        if (ask9thUnit === "markup") {
            intermediatePrice9th = initialPrice9th + askAmount9th;
            salesTaxAmount9th = sellingPrice9th - intermediatePrice9th;
            salesTax9th = (salesTaxAmount9th * 100) / intermediatePrice9th;
            message9th = ask9th + "% markup is " + "$" + round(askAmount9th, 2).toFixed(2) + "<br>";
            message9th += "The intermediate price is " + "$" + round(intermediatePrice9th, 2).toFixed(2) + "<br>";
            message9th += "The sales tax is " + round(salesTax9th, 2) + "% <br>";
            message9th += round(salesTax9th, 2) + "% sales tax is " + "$" + round(salesTaxAmount9th, 2).toFixed(2);
        }

        if (ask9thUnit === "discount") {
            intermediatePrice9th = initialPrice9th - askAmount9th;
            salesTaxAmount9th = sellingPrice9th - intermediatePrice9th;
            salesTax9th = (salesTaxAmount9th * 100) / intermediatePrice9th;
            message9th = ask9th + "% discount is " + "$" + round(askAmount9th, 2).toFixed(2) + "<br>";
            message9th += "The intermediate price is " + "$" + round(intermediatePrice9th, 2).toFixed(2) + "<br>";
            message9th += "The sales tax is " + round(salesTax9th, 2) + "% <br>";
            message9th += round(salesTax9th, 2) + "% sales tax is " + "$" + round(salesTaxAmount9th, 2).toFixed(2);
        }
       
        document.getElementById("message9th").innerHTML = message9th;
}


// Tenth
document.getElementById("sales10th").addEventListener("submit", sales10th);
function sales10th(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice10th = parseFloat(document.getElementById("initialPrice10th").value, 10) || 0,
        ask10th1 = parseFloat(document.getElementById("ask10th1").value, 10) || 0,
        ask10thUnit1 = document.getElementById("ask10thUnit1").value,
        ask10th2 = parseFloat(document.getElementById("ask10th2").value, 10) || 0,
        ask10thUnit2 = document.getElementById("ask10thUnit2").value,
        askAmount10th1,
        askAmount10th2,
        intermediatePrice10th,
        sellingPrice10th,
        message10th;
        
        askAmount10th1 = (ask10th1 / 100) * initialPrice10th;
        
        
        if ((ask10thUnit1 === "markup") && (ask10thUnit2 === "markup")) {
            intermediatePrice10th = initialPrice10th + askAmount10th1;
            askAmount10th2 = (ask10th2 / 100) * intermediatePrice10th;
            sellingPrice10th = intermediatePrice10th + askAmount10th2;
            message10th = ask10th1 + "% markup (first markup) is " + "$" + round(askAmount10th1, 2).toFixed(2) + "<br>";
            message10th += "The intermediate price is " + "$" + round(intermediatePrice10th, 2).toFixed(2) + "<br>";
            message10th += ask10th2 + "% markup (second markup) is " + "$" + round(askAmount10th2, 2).toFixed(2) + "<br>";
            message10th += "The selling price is " + "$" + round(sellingPrice10th, 2).toFixed(2);
        }

        if ((ask10thUnit1 === "markup") && (ask10thUnit2 === "discount")) {
            intermediatePrice10th = initialPrice10th + askAmount10th1;
            askAmount10th2 = (ask10th2 / 100) * intermediatePrice10th;
            sellingPrice10th = intermediatePrice10th - askAmount10th2;
            message10th = ask10th1 + "% markup is " + "$" + round(askAmount10th1, 2).toFixed(2) + "<br>";
            message10th += "The intermediate price is " + "$" + round(intermediatePrice10th, 2).toFixed(2) + "<br>";
            message10th += ask10th2 + "% discount is " + "$" + round(askAmount10th2, 2).toFixed(2) + "<br>";
            message10th += "The selling price is " + "$" + round(sellingPrice10th, 2).toFixed(2);
        }
        
        if ((ask10thUnit1 === "discount") && (ask10thUnit2 === "markup")) {
            intermediatePrice10th = initialPrice10th - askAmount10th1;
            askAmount10th2 = (ask10th2 / 100) * intermediatePrice10th;
            sellingPrice10th = intermediatePrice10th + askAmount10th2;
            message10th = ask10th1 + "% discount is " + "$" + round(askAmount10th1, 2).toFixed(2) + "<br>";
            message10th += "The intermediate price is " + "$" + round(intermediatePrice10th, 2).toFixed(2) + "<br>";
            message10th += ask10th2 + "% markup is " + "$" + round(askAmount10th2, 2).toFixed(2) + "<br>";
            message10th += "The selling price is " + "$" + round(sellingPrice10th, 2).toFixed(2);
        }
        
        if ((ask10thUnit1 === "discount") && (ask10thUnit2 === "discount")) {
            intermediatePrice10th = initialPrice10th - askAmount10th1;
            askAmount10th2 = (ask10th2 / 100) * intermediatePrice10th;
            sellingPrice10th = intermediatePrice10th - askAmount10th2;
            message10th = ask10th1 + "% discount (first discount) is " + "$" + round(askAmount10th1, 2).toFixed(2) + "<br>";
            message10th += "The intermediate price is " + "$" + round(intermediatePrice10th, 2).toFixed(2) + "<br>";
            message10th += ask10th2 + "% discount (second discount) is " + "$" + round(askAmount10th2, 2).toFixed(2) + "<br>";
            message10th += "The selling price is " + "$" + round(sellingPrice10th, 2).toFixed(2);
        }
       
        document.getElementById("message10th").innerHTML = message10th;
}



// Eleventh
document.getElementById("sales11th").addEventListener("submit", sales11th);
function sales11th(event) {
    event.preventDefault();
    event.stopPropagation();

    var initialPrice11th = parseFloat(document.getElementById("initialPrice11th").value, 10) || 0,
        ask11th1 = parseFloat(document.getElementById("ask11th1").value, 10) || 0,
        ask11thUnit1 = document.getElementById("ask11thUnit1").value,
        ask11th2 = parseFloat(document.getElementById("ask11th2").value, 10) || 0,
        ask11thUnit2 = document.getElementById("ask11thUnit2").value,
        salesTax11th = parseFloat(document.getElementById("salesTax11th").value, 10) || 0,
        askAmount11th1,
        askAmount11th2,
        firstIntermediatePrice11th,
        secondIntermediatePrice11th,
        salesTaxAmount11th,
        sellingPrice11th,
        message11th;
        
        askAmount11th1 = (ask11th1 / 100) * initialPrice11th;
        
        
        if ((ask11thUnit1 === "markup") && (ask11thUnit2 === "markup")) {
            firstIntermediatePrice11th = initialPrice11th + askAmount11th1;
            askAmount11th2 = (ask11th2 / 100) * firstIntermediatePrice11th;
            secondIntermediatePrice11th = firstIntermediatePrice11th + askAmount11th2;
            salesTaxAmount11th = (salesTax11th / 100) * secondIntermediatePrice11th;
            sellingPrice11th = secondIntermediatePrice11th + salesTaxAmount11th;
            message11th = ask11th1 + "% markup (first markup) is " + "$" + round(askAmount11th1, 2).toFixed(2) + "<br>";
            message11th += "The first intermediate price is " + "$" + round(firstIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += ask11th2 + "% markup (second markup) is " + "$" + round(askAmount11th2, 2).toFixed(2) + "<br>";
            message11th += "The second intermediate price is " + "$" + round(secondIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += salesTax11th + "% sales tax is " + "$" + round(salesTaxAmount11th, 2).toFixed(2) + "<br>";
            message11th += "The selling price is " + "$" + round(sellingPrice11th, 2).toFixed(2);
        }

        if ((ask11thUnit1 === "markup") && (ask11thUnit2 === "discount")) {
            firstIntermediatePrice11th = initialPrice11th + askAmount11th1;
            askAmount11th2 = (ask11th2 / 100) * firstIntermediatePrice11th;
            secondIntermediatePrice11th = firstIntermediatePrice11th - askAmount11th2;
            salesTaxAmount11th = (salesTax11th / 100) * secondIntermediatePrice11th;
            sellingPrice11th = secondIntermediatePrice11th + salesTaxAmount11th;
            message11th = ask11th1 + "% markup is " + "$" + round(askAmount11th1, 2).toFixed(2) + "<br>";
            message11th += "The first intermediate price is " + "$" + round(firstIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += ask11th2 + "% discount is " + "$" + round(askAmount11th2, 2).toFixed(2) + "<br>";
            message11th += "The second intermediate price is " + "$" + round(secondIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += salesTax11th + "% sales tax is " + "$" + round(salesTaxAmount11th, 2).toFixed(2) + "<br>";
            message11th += "The selling price is " + "$" + round(sellingPrice11th, 2).toFixed(2);
        }
        
        if ((ask11thUnit1 === "discount") && (ask11thUnit2 === "markup")) {
            firstIntermediatePrice11th = initialPrice11th - askAmount11th1;
            askAmount11th2 = (ask11th2 / 100) * firstIntermediatePrice11th;
            secondIntermediatePrice11th = firstIntermediatePrice11th + askAmount11th2;
            salesTaxAmount11th = (salesTax11th / 100) * secondIntermediatePrice11th;
            sellingPrice11th = secondIntermediatePrice11th + salesTaxAmount11th;
            message11th = ask11th1 + "% discount is " + "$" + round(askAmount11th1, 2).toFixed(2) + "<br>";
            message11th += "The first intermediate price is " + "$" + round(firstIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += ask11th2 + "% markup is " + "$" + round(askAmount11th2, 2).toFixed(2) + "<br>";
            message11th += "The second intermediate price is " + "$" + round(secondIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += salesTax11th + "% sales tax is " + "$" + round(salesTaxAmount11th, 2).toFixed(2) + "<br>";
            message11th += "The selling price is " + "$" + round(sellingPrice11th, 2).toFixed(2);
        }
        
        if ((ask11thUnit1 === "discount") && (ask11thUnit2 === "discount")) {
            firstIntermediatePrice11th = initialPrice11th - askAmount11th1;
            askAmount11th2 = (ask11th2 / 100) * firstIntermediatePrice11th;
            secondIntermediatePrice11th = firstIntermediatePrice11th - askAmount11th2;
            salesTaxAmount11th = (salesTax11th / 100) * secondIntermediatePrice11th;
            sellingPrice11th = secondIntermediatePrice11th + salesTaxAmount11th;
            message11th = ask11th1 + "% discount (first discount) is " + "$" + round(askAmount11th1, 2).toFixed(2) + "<br>";
            message11th += "The first intermediate price is " + "$" + round(firstIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += ask11th2 + "% discount (second discount) is " + "$" + round(askAmount11th2, 2).toFixed(2) + "<br>";
            message11th += "The second intermediate price is " + "$" + round(secondIntermediatePrice11th, 2).toFixed(2) + "<br>";
            message11th += salesTax11th + "% sales tax is " + "$" + round(salesTaxAmount11th, 2).toFixed(2) + "<br>";
            message11th += "The selling price is " + "$" + round(sellingPrice11th, 2).toFixed(2);
        }
       
        document.getElementById("message11th").innerHTML = message11th;
}