let prompt = window.prompt('Qual é Seu Nome');

if (prompt === null || prompt === "") {
  prompt = "Indivíduo";
}

let p = window.document.getElementById('bv');
p.innerHTML = `Obrigado Por Visitar Meu Portfolio, ${prompt}. Que DEUS te Abençoe, Amém?`;