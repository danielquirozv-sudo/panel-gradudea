(function () {
  'use strict';

  var STORAGE_PREFIX = 'gradudea-a11y-';

  var body = document.body;
  var btnNormal   = document.getElementById('btn-tam-normal');
  var btnGrande   = document.getElementById('btn-tam-grande');
  var btnXGrande  = document.getElementById('btn-tam-xgrande');
  var btnContraste = document.getElementById('btn-contraste');
  var btnReset    = document.getElementById('btn-reset');
  var live        = document.getElementById('a11y-live');

  function anunciar(mensaje) {
    if (!live) return;
    live.textContent = '';
    setTimeout(function () { live.textContent = mensaje; }, 50);
  }

  function aplicarTamano(tam, anunciarCambio) {
    body.classList.remove('tam-grande', 'tam-xgrande');
    btnNormal.setAttribute('aria-pressed', 'false');
    btnGrande.setAttribute('aria-pressed', 'false');
    btnXGrande.setAttribute('aria-pressed', 'false');
    var nombre = 'normal';
    if (tam === 'grande') {
      body.classList.add('tam-grande');
      btnGrande.setAttribute('aria-pressed', 'true');
      nombre = 'grande';
    } else if (tam === 'xgrande') {
      body.classList.add('tam-xgrande');
      btnXGrande.setAttribute('aria-pressed', 'true');
      nombre = 'extra grande';
    } else {
      btnNormal.setAttribute('aria-pressed', 'true');
    }
    try { localStorage.setItem(STORAGE_PREFIX + 'tam', tam); } catch (e) {}
    if (anunciarCambio) anunciar('Tamaño de letra ' + nombre + ' activado.');
  }

  function aplicarContraste(activo, anunciarCambio) {
    if (activo) {
      body.classList.add('alto-contraste');
      btnContraste.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.remove('alto-contraste');
      btnContraste.setAttribute('aria-pressed', 'false');
    }
    try { localStorage.setItem(STORAGE_PREFIX + 'contraste', activo ? '1' : '0'); } catch (e) {}
    if (anunciarCambio) anunciar(activo ? 'Alto contraste activado.' : 'Alto contraste desactivado.');
  }

  btnNormal.addEventListener('click',  function () { aplicarTamano('normal', true); });
  btnGrande.addEventListener('click',  function () { aplicarTamano('grande', true); });
  btnXGrande.addEventListener('click', function () { aplicarTamano('xgrande', true); });
  btnContraste.addEventListener('click', function () {
    aplicarContraste(!body.classList.contains('alto-contraste'), true);
  });
  btnReset.addEventListener('click', function () {
    aplicarTamano('normal', false);
    aplicarContraste(false, false);
    anunciar('Ajustes de accesibilidad restablecidos al valor por defecto.');
  });

  try {
    var tamGuardado = localStorage.getItem(STORAGE_PREFIX + 'tam');
    if (tamGuardado) { aplicarTamano(tamGuardado, false); }
    var contrasteGuardado = localStorage.getItem(STORAGE_PREFIX + 'contraste');
    if (contrasteGuardado === '1') { aplicarContraste(true, false); }
  } catch (e) {}
})();
