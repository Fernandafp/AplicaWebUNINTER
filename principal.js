// Valida se todos os campos do formulário foram preenchidos corretamente

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');

    // Adiciona evento ao enviar o formulário
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita o envio padrão do formulário

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Verifica se algum campo está vazio
        if (!nome || !email || !mensagem) {
            alert("Por favor, preencha todos os campos."); // Alerta se estiver vazio
        } else {
            alert("Mensagem enviada com sucesso!"); // Alerta de sucesso
            form.reset(); // Limpa os campos do formulário
        }
    });
});
