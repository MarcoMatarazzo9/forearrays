const nomes = ["Ana", "João", "Carlos"];

const lista = document.getElementById('bemvindo');

nomes.forEach((nome) => {
    const item = document.createElement('li');
    item.textContent = `Olá, ${nome}! Seja bem-vinda(o)!`;
    lista.appendChild(item);
});