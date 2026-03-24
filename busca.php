<?php

// Configurações de conexão com o banco de dados
$host = "localhost";
$user = "root";
$pass = "12345678"; 
$db = "BuscaJs";

// Criando conexão
$conn = new mysqli($host, $user, $pass, $db);

$nome = $_GET['nome'];

//query para buscar o nome no banco de dados
$sql = "SELECT * FROM alunos WHERE LOWER(nome) = '$nome'";
$result = $conn->query($sql);

if($result->num_rows > 0) {
   
    $row = $result->fetch_assoc();

    // Se encontrar o nome, retorna os dados em formato JSON
    echo json_encode([
        'encontrado' => true,
        'nome' => $row['nome']   
    ]);    
} else {
    // Se não encontrar o nome, retorna uma resposta indicando que não foi encontrado
    echo json_encode([
        'encontrado' => false
    ]);
}

?>