const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombres");
const correo= document.getElementById("correo");
const edad = document.getElementById("numero-contacto");
const alertas = document.getElementById("alertas");

$(document).ready(function () {

  $('#formulario').on('submit', function (e) {
    e.preventDefault(); 

    let mensajes = '';
    let entrar = false;

    const nombre = $('#nombres').val();
    const correo = $('#correo').val();

    if (nombre.length < 3) {
      mensajes += 'El nombre debe tener al menos 3 caracteres<br>';
      entrar = true;
    }

    if (!correo.includes('@')) {
      mensajes += 'El correo no es válido<br>';
      entrar = true;
    }

    if (entrar) {
      $('#alertas').html(mensajes);
    } else {
      $('#alertas').html('Formulario enviado correctamente');
      $('.form-register').toggleClass('alt-color');
    }
  });

});


/*cambiar color al formulario */
$(document).ready(function () {
  $('#colorBtn').on('click', function () {
    $('.form-register').toggleClass('alt-color');
  });
});