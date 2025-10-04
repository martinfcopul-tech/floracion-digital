// Al hacer clic en una estación, mostramos su nombre
document.querySelectorAll('.season').forEach(b => {
  b.addEventListener('click', () => {
    const season = b.dataset.s;
    document.getElementById('mapa').textContent = `Mostrando floración en ${season}`;
  });
});