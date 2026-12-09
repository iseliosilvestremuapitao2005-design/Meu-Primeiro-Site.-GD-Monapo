function classificarAluno() {
    let nome = document.getElementById("nome").value;
    let nota = Number(document.getElementById("nota").value);
    let mensagem = "";
    //Verificar os dados
    if (nome.trim() === "" || nota < 0 || nota > 20 || document.getElementById("nota").value === ""){
        mensagem = "Introduza um nome e uma nota valida.";
    } else if (nota >= 17){
        mensagem = `Parabens ${nome}! Excelente desempenho.`;
    } else if (nota >= 14){
        mensagem = `Muito bom ${nome}!`;
    } else if (nota >= 10){
        mensagem = `Parabens ${nome}! Estas aprovado.`;
    } else {
        mensagem = `Atencao, ${nome}! Estas reprovado.`;
    }
document.getElementById("resultado").innerHTML = mensagem;
}