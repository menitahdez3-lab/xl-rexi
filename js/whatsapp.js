const whatsappBoton = document.getElementById("whatsappBoton");

let moviendo = false;
let desplazamientoX = 0;
let desplazamientoY = 0;

whatsappBoton.addEventListener("pointerdown", function(e) {

    moviendo = true;

    const rect = whatsappBoton.getBoundingClientRect();

    desplazamientoX = e.clientX - rect.left;
    desplazamientoY = e.clientY - rect.top;

    whatsappBoton.setPointerCapture(e.pointerId);

});


whatsappBoton.addEventListener("pointermove", function(e) {

    if (!moviendo) return;

    let x = e.clientX - desplazamientoX;
    let y = e.clientY - desplazamientoY;

    const maxX = window.innerWidth - whatsappBoton.offsetWidth;
    const maxY = window.innerHeight - whatsappBoton.offsetHeight;

    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    whatsappBoton.style.left = x + "px";
    whatsappBoton.style.top = y + "px";

    whatsappBoton.style.right = "auto";
    whatsappBoton.style.bottom = "auto";

});


whatsappBoton.addEventListener("pointerup", function() {

    moviendo = false;

});