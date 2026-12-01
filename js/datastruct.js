document.addEventListener('DOMContentLoaded', () => {
  const stackInput = document.getElementById('stack-input');
  const pushBtn = document.getElementById('push-btn');
  const popBtn = document.getElementById('pop-btn');
  const stackVisual = document.getElementById('stack-visual');

  const MAX_SIZE = 7;
  const stack = [];

  function renderStack(statusMsg = '') {
    stackVisual.innerHTML = '';

    if (stack.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'empty-msg';
      empty.textContent = statusMsg || 'La pila está vacía. Hacé Push para apilar elementos.';
      stackVisual.appendChild(empty);
      return;
    }

    stack.forEach((value, index) => {
      const node = document.createElement('div');
      const isTop = index === stack.length - 1;
      node.className = isTop ? 'stack-item top' : 'stack-item';
      node.textContent = isTop ? `${value} (TOP)` : value;
      stackVisual.appendChild(node);
    });
  }

  function handlePush() {
    if (stack.length >= MAX_SIZE) {
      stackInput.value = '';
      stackInput.placeholder = 'Stack Overflow (Máx 7)';
      return;
    }

    const raw = stackInput.value.trim();
    const val = raw !== '' ? raw : String(Math.floor(Math.random() * 90) + 10);

    stack.push(val);
    stackInput.value = '';
    stackInput.placeholder = 'Valor (ej. 42)';
    renderStack();
  }

  function handlePop() {
    if (stack.length === 0) {
      renderStack('Stack Underflow: no hay elementos para desapilar.');
      return;
    }

    stack.pop();
    stackInput.placeholder = 'Valor (ej. 42)';
    renderStack();
  }

  pushBtn.addEventListener('click', handlePush);
  popBtn.addEventListener('click', handlePop);

  stackInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handlePush();
    }
  });
});