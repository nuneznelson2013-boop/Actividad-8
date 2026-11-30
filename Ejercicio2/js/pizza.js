function iniciar() {
    document.getElementById("calcular").addEventListener("click", calcular, false);
    document.getElementById("pizzaForm").addEventListener("change", calcular, false);
}
if (window.addEventListener) window.addEventListener("load", iniciar, false);

function calcular() {
    var total = 0;
    var tamanos = document.getElementsByName("tamano");
    for (var i = 0; i < tamanos.length; i++) {
        if (tamanos[i].checked) { total += parseFloat(tamanos[i].value); break; }
    }
    var ingredientes = document.getElementsByName("ingrediente");
    for (var j = 0; j < ingredientes.length; j++) {
        if (ingredientes[j].checked) { total += parseFloat(ingredientes[j].value); }
    }
    document.getElementById("resultado").value = total.toFixed(2);
}