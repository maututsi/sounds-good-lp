function validarFormulario() {
    const getElement = (id) => {
        return document.querySelector(`#${id}`);
    }

    const inputNombre = getElement("i-nombre");
    const inputCorreo = getElement("i-correo");
    const inputTel = getElement("i-tel");
    const inputIns = getElement("i-ins");
    const inputMotivo = getElement("i-motivo");
    const inputMensaje = getElement("i-mensaje");
    const inputPriv = getElement("i-priv");

    const obligatorios = [
        inputNombre, 
        inputCorreo, 
        inputTel,  
        inputMotivo, 
        inputMensaje
    ];

    const avisoCampos = getElement("aviso-campos");

    obligatorios.forEach((input) => {
        if (input.value.toString().trim() === "" || input.value === "default") {
            input.style.border = "2px solid #FF7575";
            input.style.borderRadius = "10px";
            
            avisoCampos.style.visibility = "visible";
            avisoCampos.textContent += input.name + ", ";
        }
    });

    avisoCampos.textContent += ". "

    if (!inputPriv.checked) {
        avisoCampos.textContent += "Para enviar, acepte el aviso de privacidad.";
    }

    avisoCampos.textContent = avisoCampos.textContent.replace(", .", ".");

    if (avisoCampos.style.visibility === "hidden") {
        obligatorios.forEach((input), () => {
            input.value = input.defaultValue;
        })

        getElement("confirmacion-envio").style.visibility = "visible";
    }
}

const btnSubmit = document.getElementById("b-submit");
btnSubmit.addEventListener("click", validarFormulario);