let prompt = window.prompt('Qual é Seu Nome');

if (prompt === "") {
  prompt = "Indivíduo";
}

let p = window.document.getElementById('bv');
p.innerHTML = `Obrigado Por Visitar Meu Portfolio, ${prompt}. Que DEUS te Abençoe, Amém?`;