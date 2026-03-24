async function buscarAluno() {
    const campoInput = document.getElementById("nomeBusca");
    const elementoResultado = document.getElementById("resultado"); 
    
    let nomeDigitado = campoInput.value.trim().toLowerCase();

    if (nomeDigitado === "") {
        elementoResultado.textContent = "Por favor, digite um nome para buscar.";
        elementoResultado.style.color = "orange";
        return;
    }

    elementoResultado.textContent = "Buscando...";
    elementoResultado.style.color = "black";

    try {
        let resposta = await fetch("busca.php?nome=" + encodeURIComponent(nomeDigitado));
        
        if (!resposta.ok) throw new Error("Erro na rede");

        let dados = await resposta.json();

        if (dados.encontrado) {
            elementoResultado.textContent = "Aluno encontrado: " + dados.nome;
            elementoResultado.style.color = "green";
        } else {
            elementoResultado.textContent = "Aluno não encontrado.";
            elementoResultado.style.color = "red";
        }

    } catch (error) {
        elementoResultado.textContent = "Ocorreu um erro ao buscar os dados.";
        elementoResultado.style.color = "red";
        console.error("Erro na requisição:", error);
    }
}