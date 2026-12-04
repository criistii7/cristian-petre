/* ia.cristi · webs para negocios. Sin cookies, sin analítica, sin peticiones a terceros. */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  /* Copiar el correo */
  Array.prototype.forEach.call(d.querySelectorAll('[data-copiar]'), function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-copiar');
      var hecho = function () { b.textContent = 'copiado'; setTimeout(function () { b.textContent = 'copiar'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(hecho, function () { window.prompt('Copia mi correo:', t); });
      } else {
        window.prompt('Copia mi correo:', t);
      }
    });
  });

  /* Formulario: no envía nada, solo prepara el WhatsApp o el correo con el mensaje escrito */
  var form = d.getElementById('escribe');
  if (form) {
    form.hidden = false;
    var correo = form.getAttribute('data-correo');
    var whatsapp = form.getAttribute('data-whatsapp');
    var ultimo = null;   // por si el navegador no sabe qué botón se pulsó (Safari antiguo)
    Array.prototype.forEach.call(form.querySelectorAll('button[data-via]'), function (b) {
      b.addEventListener('click', function () { ultimo = b; });
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var boton = ev.submitter || ultimo;
      var via = boton ? boton.getAttribute('data-via') : (whatsapp ? 'whatsapp' : 'correo');
      var v = function (n) { return (form.elements[n].value || '').trim(); };
      var negocio = form.elements.negocio;
      if (!v('negocio')) {
        negocio.setAttribute('aria-invalid', 'true');
        negocio.focus();
        return;
      }
      negocio.removeAttribute('aria-invalid');
      var lineas = ['Hola, Cristian:', '', 'Me gustaría que me prepararas una propuesta de web.', '', 'Negocio: ' + v('negocio')];
      lineas.push('Web: ' + (v('web') || 'no tengo'));
      if (v('plan')) lineas.push('Web que me interesa: ' + v('plan'));
      if (v('nombre')) lineas.push('Nombre: ' + v('nombre'));
      if (v('telefono')) lineas.push('Teléfono: ' + v('telefono'));
      if (v('mensaje')) lineas.push('', v('mensaje'));
      var cuerpo = lineas.join('\r\n');
      var destino = (via === 'whatsapp' && whatsapp)
        ? 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(cuerpo)
        : 'mailto:' + correo + '?subject=' + encodeURIComponent('Propuesta de web para ' + v('negocio')) + '&body=' + encodeURIComponent(cuerpo);
      form.setAttribute('data-ultimo-enlace', destino);
      window.location.href = destino;
    });
  }

  /* Barra fija del móvil: aparece al pasar los botones de la portada y se esconde en el contacto */
  var barra = d.getElementById('barra');
  var accionesHero = d.getElementById('acciones-hero');
  var contacto = d.getElementById('contacto');
  if (barra && accionesHero && contacto && 'IntersectionObserver' in window) {
    var heroVisible = true, contactoVisible = false;
    barra.hidden = false;
    var pon = function () {
      var ver = !heroVisible && !contactoVisible;
      barra.classList.toggle('ver', ver);
      barra.inert = !ver;
      if (ver) barra.removeAttribute('aria-hidden'); else barra.setAttribute('aria-hidden', 'true');
    };
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.target === accionesHero) heroVisible = e.isIntersecting || e.boundingClientRect.top > 0;
        if (e.target === contacto) contactoVisible = e.isIntersecting;
      });
      pon();
    });
    obs.observe(accionesHero);
    obs.observe(contacto);
    pon();
  }
})();
