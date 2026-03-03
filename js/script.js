const btn = document.getElementById("btn");
const valor = document.getElementById("nvezes");

btn.addEventListener("click", gerarQuadrados);

function gerarQuadrados() {
  for (let i = 0; i < valor.value; i++) {
    const quadrado = document.createElement("div");

    quadrado.style.width = "80px";
    quadrado.style.height = "80px";
    quadrado.style.backgroundColor = "black";
    quadrado.style.margin = "10px";
    quadrado.style.display = "inline-block";

    document.body.appendChild(quadrado);
  }
}