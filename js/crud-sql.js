document.addEventListener('DOMContentLoaded', () => {
  const crudForm = document.getElementById('crud-form');
  const itemNameInput = document.getElementById('item-name');
  const itemCatSelect = document.getElementById('item-cat');
  const sqlOutput = document.getElementById('sql-output');
  const crudList = document.getElementById('crud-list');

  const STORAGE_KEY = 'portafolio_habilidades_sql';

  const defaultData = [
    { id: 1, nombre: 'PHP 8', categoria: 'Backend' },
    { id: 2, nombre: 'MySQL', categoria: 'Backend' },
    { id: 3, nombre: 'C++', categoria: 'Software' }
  ];

  let items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultData;

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function escapeSql(text) {
    return text.replace(/'/g, "''");
  }

  function renderList() {
    crudList.innerHTML = '';

    items.forEach((item) => {
      const li = document.createElement('li');

      const info = document.createElement('span');
      info.innerHTML = `<strong>#${item.id}</strong> ${item.nombre} <em>(${item.categoria})</em>`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-delete';
      delBtn.textContent = 'Eliminar';
      delBtn.addEventListener('click', () => deleteItem(item.id));

      li.appendChild(info);
      li.appendChild(delBtn);
      crudList.appendChild(li);
    });
  }

  function deleteItem(id) {
    items = items.filter((item) => item.id !== id);
    saveToStorage();
    renderList();

    sqlOutput.textContent = `DELETE FROM habilidades WHERE id = ${id};`;
  }

  crudForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = itemNameInput.value.trim();
    const categoria = itemCatSelect.value;
    if (!nombre) return;

    const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const newItem = { id: nextId, nombre, categoria };

    items.push(newItem);
    saveToStorage();
    renderList();

    sqlOutput.textContent =
      `INSERT INTO habilidades (id, tecnologia, categoria)\n` +
      `VALUES (${nextId}, '${escapeSql(nombre)}', '${escapeSql(categoria)}');`;

    itemNameInput.value = '';
  });

  renderList();
});