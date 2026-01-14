// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const formulario = document.getElementById('registroForm');
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const contrasenaInput = document.getElementById('contrasena');
    const confirmarContrasenaInput = document.getElementById('confirmarContrasena');
    const edadInput = document.getElementById('edad');
    const btnEnviar = document.getElementById('btnEnviar');
    const btnReiniciar = document.getElementById('btnReiniciar');
    const estadoMensaje = document.getElementById('estadoMensaje');
    const contadorValidos = document.getElementById('contadorValidos');
    const listaValidaciones = document.getElementById('listaValidaciones');
    const modalExito = document.getElementById('modalExito');
    const modalCerrarBtn = document.getElementById('modalCerrarBtn');
    const modalCerrar = document.querySelector('.modal-cerrar');
    const modalDatos = document.getElementById('modalDatos');

    // Estado de validación de los campos
    const estadoCampos = {
        nombre: false,
        correo: false,
        contrasena: false,
        confirmarContrasena: false,
        edad: false
    };

    // Expresiones regulares para validación
    const regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const regexContrasena = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;

    // Inicializar la aplicación
    function inicializar() {
        // Añadir event listeners a los campos
        nombreInput.addEventListener('input', validarNombre);
        correoInput.addEventListener('input', validarCorreo);
        contrasenaInput.addEventListener('input', validarContrasena);
        confirmarContrasenaInput.addEventListener('input', validarConfirmarContrasena);
        edadInput.addEventListener('input', validarEdad);
        
        // Event listener para el botón de reiniciar
        btnReiniciar.addEventListener('click', reiniciarFormulario);
        
        // Event listener para el envío del formulario
        formulario.addEventListener('submit', enviarFormulario);
        
        // Event listeners para el modal
        modalCerrarBtn.addEventListener('click', cerrarModal);
        modalCerrar.addEventListener('click', cerrarModal);
        
        // Cerrar modal al hacer clic fuera de él
        window.addEventListener('click', function(event) {
            if (event.target === modalExito) {
                cerrarModal();
            }
        });
        
        // Actualizar estado inicial
        actualizarEstado();
    }

    // Validar campo nombre
    function validarNombre() {
        const valor = nombreInput.value.trim();
        const esValido = valor.length >= 3;
        
        actualizarCampo('nombre', esValido, nombreInput);
        actualizarListaValidaciones(0, esValido, 'Nombre válido (mínimo 3 caracteres)');
        actualizarEstado();
    }

    // Validar campo correo
    function validarCorreo() {
        const valor = correoInput.value.trim();
        const esValido = regexEmail.test(valor);
        
        actualizarCampo('correo', esValido, correoInput);
        actualizarListaValidaciones(1, esValido, 'Correo electrónico válido');
        actualizarEstado();
    }

    // Validar campo contraseña
    function validarContrasena() {
        const valor = contrasenaInput.value;
        const esValido = regexContrasena.test(valor);
        
        estadoCampos.contrasena = esValido;
        actualizarCampo('contrasena', esValido, contrasenaInput);
        actualizarListaValidaciones(2, esValido, 'Contraseña segura');
        
        // Si ya hay valor en confirmar contraseña, validar también
        if (confirmarContrasenaInput.value) {
            validarConfirmarContrasena();
        }
        
        actualizarEstado();
    }

    // Validar campo confirmar contraseña
    function validarConfirmarContrasena() {
        const valor = confirmarContrasenaInput.value;
        const esValido = valor === contrasenaInput.value && estadoCampos.contrasena;
        
        actualizarCampo('confirmarContrasena', esValido, confirmarContrasenaInput);
        actualizarListaValidaciones(3, esValido, 'Contraseñas coinciden');
        actualizarEstado();
    }

    // Validar campo edad
    function validarEdad() {
        const valor = parseInt(edadInput.value);
        const esValido = !isNaN(valor) && valor >= 18;
        
        actualizarCampo('edad', esValido, edadInput);
        actualizarListaValidaciones(4, esValido, 'Edad mayor o igual a 18');
        actualizarEstado();
    }

    // Actualizar visualmente un campo (válido/inválido)
    function actualizarCampo(campo, esValido, elementoInput) {
        estadoCampos[campo] = esValido;
        
        if (esValido) {
            elementoInput.classList.remove('invalido');
            elementoInput.classList.add('valido');
        } else {
            elementoInput.classList.remove('valido');
            elementoInput.classList.add('invalido');
        }
    }

    // Actualizar la lista de validaciones
    function actualizarListaValidaciones(indice, esValido, texto) {
        const item = listaValidaciones.children[indice];
        
        if (esValido) {
            item.classList.remove('no-valida');
            item.classList.add('valida');
            item.innerHTML = `<i class="fas fa-check"></i> ${texto}`;
        } else {
            item.classList.remove('valida');
            item.classList.add('no-valida');
            item.innerHTML = `<i class="fas fa-times"></i> ${texto}`;
        }
    }

    // Actualizar estado general del formulario
    function actualizarEstado() {
        const camposValidos = Object.values(estadoCampos).filter(valor => valor).length;
        const todosValidos = camposValidos === Object.keys(estadoCampos).length;
        
        // Actualizar contador
        contadorValidos.textContent = camposValidos;
        
        // Actualizar mensaje de estado
        if (todosValidos) {
            estadoMensaje.innerHTML = `<i class="fas fa-check-circle"></i> <span>Todos los campos son válidos. Ya puedes enviar el formulario.</span>`;
            estadoMensaje.style.color = '#2ecc71';
        } else {
            estadoMensaje.innerHTML = `<i class="fas fa-exclamation-triangle"></i> <span>Completa correctamente todos los campos para habilitar el envío.</span>`;
            estadoMensaje.style.color = '#3498db';
        }
        
        // Habilitar o deshabilitar botón de envío
        btnEnviar.disabled = !todosValidos;
    }

    // Reiniciar formulario
    function reiniciarFormulario() {
        // Resetear valores
        formulario.reset();
        
        // Resetear clases
        const inputs = formulario.querySelectorAll('input');
        inputs.forEach(input => {
            input.classList.remove('valido', 'invalido');
        });
        
        // Resetear estado de campos
        Object.keys(estadoCampos).forEach(campo => {
            estadoCampos[campo] = false;
        });
        
        // Resetear lista de validaciones
        const items = listaValidaciones.querySelectorAll('li');
        items.forEach((item, index) => {
            const textos = [
                'Nombre válido (mínimo 3 caracteres)',
                'Correo electrónico válido',
                'Contraseña segura',
                'Contraseñas coinciden',
                'Edad mayor o igual a 18'
            ];
            
            item.classList.remove('valida');
            item.classList.add('no-valida');
            item.innerHTML = `<i class="fas fa-times"></i> ${textos[index]}`;
        });
        
        // Actualizar estado
        actualizarEstado();
        
        // Enfocar el primer campo
        nombreInput.focus();
    }

    // Enviar formulario
    function enviarFormulario(event) {
        event.preventDefault();
        
        // Mostrar datos en el modal
        const datos = {
            nombre: nombreInput.value,
            correo: correoInput.value,
            edad: edadInput.value
        };
        
        modalDatos.innerHTML = `
            <p><strong>Nombre:</strong> ${datos.nombre}</p>
            <p><strong>Correo:</strong> ${datos.correo}</p>
            <p><strong>Edad:</strong> ${datos.edad} años</p>
            <p><em>Los datos han sido validados correctamente.</em></p>
        `;
        
        // Mostrar modal
        modalExito.style.display = 'flex';
        
        // Podríamos enviar los datos a un servidor aquí
        console.log('Formulario enviado con datos:', datos);
    }

    // Cerrar modal
    function cerrarModal() {
        modalExito.style.display = 'none';
    }

    // Inicializar la aplicación
    inicializar();
});
