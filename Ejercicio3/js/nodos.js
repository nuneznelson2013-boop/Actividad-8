function iniciar() {
    document.getElementById("enviar").addEventListener("click", agregar, false);
}

if (window.addEventListener) window.addEventListener("load", iniciar, false);
else if (window.attachEvent) window.attachEvent("onload", iniciar);

function agregar() {
    var texto = document.getElementById("texto").value.trim();
    if (texto === "") { alert("Escribe algo primero."); return; }

    document.getElementById("contenido").className = "";
    var contenedor = document.getElementById("parrafos");

    var p = document.createElement("p");
    p.appendChild(document.createTextNode(texto));

    var btnEliminar = document.createElement("button");
    btnEliminar.appendChild(document.createTextNode("Eliminar"));
    btnEliminar.className = "btn-eliminar";
    btnEliminar.addEventListener("click", function () {
        contenedor.removeChild(p);
    }, false);

    var btnInsertar = document.createElement("button");
    btnInsertar.appendChild(document.createTextNode("Insertar antes"));
    btnInsertar.className = "btn-insertar";
    btnInsertar.addEventListener("click", function () {
        var nuevo = document.createElement("p");
        nuevo.appendChild(document.createTextNode("(insertado) " + texto));
        contenedor.insertBefore(nuevo, p);
    }, false);

    p.appendChild(btnInsertar);
    p.appendChild(btnEliminar);
    contenedor.appendChild(p);

    document.getElementById("texto").value = "";
}