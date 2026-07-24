const kitty = document.querySelector(".kitty");

kitty.addEventListener("click", ()=>{
    alert("💕 Hola mi amor, te estaba esperando.");
});

const formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputs = formulario.querySelectorAll("input");
    let completo = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            completo = false;
        }
    });

    if (completo) {
        window.location.href = "proyecto.html"; // Cambia por el nombre de tu otro HTML
    } else {
        alert("💕 Contesta todas las preguntas antes de continuar mi amor.");
    }
});