function iniciar() {
    document.getElementById("calcular").addEventListener("click", calcular, false);
    document.getElementById("limpiar").addEventListener("click", limpiar, false);
}

if (window.addEventListener) window.addEventListener("load", iniciar, false);
else if (window.attachEvent) window.attachEvent("onload", iniciar);

function calcular() {
    var total = 0;
    var tamanos = document.getElementsByName("tamano");
    for (var i = 0; i < tamanos.length; i++) {
        if (tamanos[i].checked) { total += parseFloat(tamanos[i].value); break; }
    }
    var ingredientes = document.getElementsByName("ingrediente");
    for (var j = 0; j < ingredientes.length; j++) {
        if (ingredientes[j].checked) total += parseFloat(ingredientes[j].value);
    }
    document.getElementById("resultado").innerHTML = "Total: $" + total.toFixed(2);
}

function limpiar() {
    document.getElementById("resultado").innerHTML = "Total: $0.00";
}