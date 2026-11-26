const formulario = document.querySelector("#cadastro");
const resultado = document.querySelector("#resultado");
const { nome, telefone, cidade } = formulario.elements;

formulario.addEventListener("input", (evento) => {
  evento.target.setCustomValidity("");
  resultado.textContent = "";
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nomeCompleto = nome.value.trim();
  const numero = telefone.value.trim().replace(/[()\s-]/g, "");
  nome.setCustomValidity(nomeCompleto ? "" : "Informe o nome completo.");
  telefone.setCustomValidity(
    /^[0-9]{10,11}$/.test(numero) ? "" : "Informe 10 ou 11 dígitos, incluindo o DDD.",
  );
  cidade.setCustomValidity(cidade.value.trim() ? "" : "Informe a cidade.");

  if (!formulario.reportValidity()) {
    return;
  }

  formulario.reset();
  resultado.textContent = `Cadastro concluído, ${nomeCompleto}!`;
});
