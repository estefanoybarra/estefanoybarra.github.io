document.addEventListener('DOMContentLoaded', () => {
  const decInput = document.getElementById('dec-input');
  const binOut = document.getElementById('bin-out');
  const hexOut = document.getElementById('hex-out');

  decInput.addEventListener('input', (e) => {
    const raw = e.target.value.trim();

    if (raw === '') {
      binOut.textContent = '0000';
      hexOut.textContent = '0x0';
      return;
    }

    const num = Number(raw);

    if (!Number.isInteger(num) || num < 0) {
      binOut.textContent = 'Solo enteros >= 0';
      hexOut.textContent = '---';
      return;
    }

    // Convertir a binario y rellenar con ceros para formar bloques de 4 bits
    const rawBin = num.toString(2);
    const paddedBin = rawBin.padStart(Math.ceil(rawBin.length / 4) * 4, '0');
    const formattedBin = paddedBin.match(/.{1,4}/g).join(' ');

    // Convertir a hexadecimal en mayúsculas
    const formattedHex = '0x' + num.toString(16).toUpperCase();

    binOut.textContent = formattedBin;
    hexOut.textContent = formattedHex;
  });
});