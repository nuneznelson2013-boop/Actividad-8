var i = 0;
function increment() { i += 1; }

function removeElement(parentDiv, childDiv) {
    if (document.getElementById(childDiv)) {
        var child = document.getElementById(childDiv);
        var parent = document.getElementById(parentDiv);
        parent.removeChild(child);
    }
}

function crearBotonEliminar(idDestino) {
    var g = document.createElement("img");
    // Esta es la X roja exacta del libro (en formato base64, no requiere descarga)
    g.src = "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23cc0000' d='M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E";
    g.className = "delete-icon";
    g.setAttribute("onclick", "removeElement('myForm','" + idDestino + "')");
    return g;
}

function nameFunction() { crearInput("text", "Nombre", "textelement_"); }
function emailFunction() { crearInput("text", "Correo electrónico", "textelement_"); }
function contactFunction() { crearInput("text", "Contact", "textelement_"); }
function textareaFunction() { crearInput("textarea", "Comentario", "textelement_"); }
function fileFunction() { crearInput("file", "", "fileelement_"); }

function crearInput(tipo, placeholder, prefijo) {
    var r = document.createElement("span");
    var y = document.createElement(tipo === "textarea" ? "textarea" : "input");

    if (tipo !== "textarea") y.setAttribute("type", tipo);
    if (placeholder) y.setAttribute("placeholder", placeholder);
    if (tipo === "textarea") { y.setAttribute("cols", "30"); y.setAttribute("rows", "3"); }

    increment();
    y.setAttribute("name", prefijo + i);

    r.appendChild(y);
    r.appendChild(crearBotonEliminar("id_" + i));
    r.setAttribute("id", "id_" + i);
    document.getElementById("myForm").appendChild(r);
}

function resetElements() {
    document.getElementById('myForm').innerHTML = '';
}