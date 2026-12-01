document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const accentPicker = document.getElementById('accent-picker');
  const radiusSlider = document.getElementById('radius-slider');
  const radiusVal = document.getElementById('radius-val');

  // Cambiar color de acento en tiempo real
  accentPicker.addEventListener('input', (e) => {
    root.style.setProperty('--accent', e.target.value);
  });

  // Cambiar radio de los bordes en tiempo real
  radiusSlider.addEventListener('input', (e) => {
    const px = `${e.target.value}px`;
    root.style.setProperty('--radius', px);
    radiusVal.textContent = px;
  });
});