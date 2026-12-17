function updateScore(){
  const boxes = document.querySelectorAll('.check-item input[type="checkbox"]');
  let checked = 0;
  boxes.forEach(b => { if(b.checked) checked++; });
  document.getElementById('scoreNum').textContent = checked;
  document.getElementById('scoreBar').style.width = (checked/boxes.length*100) + '%';
}
 
// 3D tilt on tool cards
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--ry', (x * 10) + 'deg');
    card.style.setProperty('--rx', (-y * 10) + 'deg');
  });
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
});
