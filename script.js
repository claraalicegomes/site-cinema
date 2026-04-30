// Função para mostrar um alerta ao clicar no filme
function mostrarMensagem(nomeFilme) {
    alert("Você clicou em " + nomeFilme + "! Ótima escolha de cinema.");
}

// Lógica para o formulário não recarregar a página e mostrar um feedback
const formulario = document.getElementById('meuFormulario');

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio real para podermos ver a mágica
        const nome = document.getElementById('nome').value;
        alert("Obrigada pelo contato, " + nome + "! Clara responderá em breve.");
    });
}