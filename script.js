function salvar() {
  localStorage.setItem("gradeHoraria", document.getElementById("grade").innerHTML);
  alert("Grade salva com sucesso!");
}

function carregar() {
  const dados = localStorage.getItem("gradeHoraria");
  if (dados) document.getElementById("grade").innerHTML = dados;
}

function salvarTopo() {
  ["curso", "coordenador", "ano", "curriculo", "semestre"].forEach(id => {
    localStorage.setItem(id, document.getElementById(id).value);
  });
}

function carregarTopo() {
  ["curso", "coordenador", "ano", "curriculo", "semestre"].forEach(id => {
    const valor = localStorage.getItem(id);
    if (valor) document.getElementById(id).value = valor;
  });
}

window.onload = () => {
  carregar();
  carregarTopo();
};