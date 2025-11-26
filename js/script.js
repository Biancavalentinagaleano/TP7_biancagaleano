document.addEventListener('DOMContentLoaded', () => {

  // Toggle menú responsive
  window.toggleMenu = function() {
    const menu = document.getElementById("menu");
    if (!menu) return;
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
  };

  // Like con contador
  window.like = function(idLike, idContador) {

    const likeEl = document.getElementById(idLike);
    const contadorEl = document.getElementById(idContador);

    if (!likeEl || !contadorEl) {
      console.warn("Error en IDs:", idLike, idContador);
      return;
    }

    let contador = parseInt(contadorEl.innerText);

    // Si estaba activo → quitar y restar
    if (likeEl.classList.contains('liked')) {
      likeEl.classList.remove('liked');
      contador--;
    } 
    // Si NO estaba activo → poner y sumar
    else {
      likeEl.classList.add('liked');
      contador++;
    }

    contadorEl.innerText = contador;
  };

});
