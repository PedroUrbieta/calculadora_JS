var v1 = '';
var ex = '';
var v2 ='';

function atb_num(num){
    v1 += num;
    document.getElementById("display").value += num;
}

function op(suf){
    v2 = v1;
    ex = suf;
    document.getElementById("display").value += suf;
    v1 = '';
    
}

function executar(){
    if(ex == "-") document.getElementById("display").value = parseFloat(v2) - parseFloat(v1);
    if(ex == "+") document.getElementById("display").value = parseFloat(v2) + parseFloat(v1);
    if(ex == "*") document.getElementById("display").value = parseFloat(v2) * parseFloat(v1);
    if(ex == "/") document.getElementById("display").value = parseFloat(v2) / parseFloat(v1);
}

function clearDisplay(){
    document.getElementById("display").value = '';
    v1 = '';
    v2 = '';
    ex = '';
}



