var contador = 0;

function iniciar() {
    var botones = document.getElementById("panel").getElementsByTagName("button");
    for (var i = 0; i < botones.length; i++) {
        botones[i].addEventListener("click", function () {
            crearCampo(this.getAttribute("data-tipo"));
        }, false);
    }
}

if (window.addEventListener) window.addEventListener("load", iniciar, false);
else if (window.attachEvent) window.attachEvent("onload", iniciar);

function crearCampo(tipo) {
    var form = document.getElementById("formDinamico");
    var wrapper = document.createElement("div");
    wrapper.className = "campo";

    var etiqueta = document.createElement("label");
    etiqueta.appendChild(document.createTextNode("Campo " + (++contador) + " (" + tipo + "): "));
    wrapper.appendChild(etiqueta);

    var campo;
    if (tipo === "textarea") {
        campo = document.createElement("textarea");
        campo.rows = 2;
        campo.cols = 30;
    } else {
        campo = document.createElement("input");
        campo.type = tipo;
        if (tipo === "checkbox" || tipo === "radio") campo.value = "opcion" + contador;
    }
    wrapper.appendChild(campo);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.appendChild(document.createTextNode("x"));
    btn.className = "btn-quitar";
    btn.addEventListener("click", function () {
        form.removeChild(wrapper);
    }, false);
    wrapper.appendChild(btn);

    form.appendChild(wrapper);
}