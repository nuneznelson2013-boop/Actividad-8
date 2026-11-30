function iniciar() {
    document.getElementById("enviar").addEventListener("click", procesar, false);
}
if (window.addEventListener) window.addEventListener("load", iniciar, false);

function procesar() {
    var accion = document.querySelector('input[name="accion"]:checked').value;
    var num = document.getElementById("num").value;
    var resultado = document.getElementById("resultado");

    if (accion === "agregar") {
        var p = document.createElement("p");
        p.innerHTML = "<strong>Nodo " + (resultado.children.length + 1) + ":</strong> Este es un nuevo párrafo agregado.";
        resultado.appendChild(p);
    } else if (accion === "eliminar") {
        if (num && resultado.children[num - 1]) {
            resultado.removeChild(resultado.children[num - 1]);
        } else {
            alert("Número de nodo no válido.");
        }
    } else if (accion === "insertar") {
        if (num && resultado.children[num - 1]) {
            var p = document.createElement("p");
            p.innerHTML = "<strong>Nodo insertado:</strong> Este párrafo se insertó antes.";
            resultado.insertBefore(p, resultado.children[num - 1]);
        } else {
            alert("Número de nodo no válido.");
        }
    }
}