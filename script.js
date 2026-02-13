function mostrarInfo(tipo) {
  const info = document.getElementById("info");
  let texto = "";

  switch (tipo) {
    case 'fisica':
      texto = "<h3>Violência Física</h3><p>Agressões como empurrões, tapas, socos, estrangulamento e uso de armas.</p>";
      break;
    case 'psicologica':
      texto = "<h3>Violência Psicológica</h3><p>Ações que causem dano emocional, como ameaças, humilhação, isolamento ou chantagem.</p>";
      break;
    case 'sexual':
      texto = "<h3>Violência Sexual</h3><p>Forçar relações sexuais sem consentimento ou impedir o uso de métodos contraceptivos.</p>";
      break;
    case 'moral':
      texto = "<h3>Violência Moral</h3><p>Acusações falsas, calúnias, difamações ou exposição da vida íntima da mulher.</p>";
      break;
    case 'patrimonial':
      texto = "<h3>Violência Patrimonial</h3><p>Controlar ou destruir bens, documentos, dinheiro, objetos pessoais ou recursos financeiros da mulher.</p>";
      break;
  }

  info.innerHTML = texto;
}

function mostrarInfo(tipo) {
  const info = document.getElementById("info");
  let texto = "";

  switch (tipo) {
    case 'fisica':
      texto = "<h3>Violência Física</h3><p>Agressões como empurrões, tapas, socos, estrangulamento e uso de armas.</p>";
      break;
    case 'psicologica':
      texto = "<h3>Violência Psicológica</h3><p>Ações que causem dano emocional, como ameaças, humilhação, isolamento ou chantagem.</p>";
      break;
    case 'sexual':
      texto = "<h3>Violência Sexual</h3><p>Forçar relações sexuais sem consentimento ou impedir o uso de métodos contraceptivos.</p>";
      break;
    case 'moral':
      texto = "<h3>Violência Moral</h3><p>Acusações falsas, calúnias, difamações ou exposição da vida íntima da mulher.</p>";
      break;
    case 'patrimonial':
      texto = "<h3>Violência Patrimonial</h3><p>Controlar ou destruir bens, documentos, dinheiro, objetos pessoais ou recursos financeiros da mulher.</p>";
      break;
  }

  info.innerHTML = texto;
}

// Criar símbolos ♀ flutuando
for (let i = 0; i < 20; i++) {
  const simbolo = document.createElement("div");
  simbolo.classList.add("simbolo-flutuante");
  simbolo.textContent = "♀";

  // posição aleatória na tela
  simbolo.style.left = `${Math.random() * 100}%`;
  simbolo.style.top = `${Math.random() * 100}%`;

  // tamanho aleatório
  const tamanho = Math.random() * 20 + 15; // entre 15px e 35px
  simbolo.style.fontSize = `${tamanho}px`;

  // duração da animação aleatória
  simbolo.style.animationDuration = `${Math.random() * 5 + 5}s`;

  document.getElementById("simbolos-flutuantes").appendChild(simbolo);
}
