
function adicionarTarefa() {
    let tarefa = document.getElementById("tarefa").value;

    if (tarefa == "") {
        alert("Digite uma tarefa!");
    } else {
        let lista = document.getElementById("lista");

        lista.innerHTML += "<li>" + tarefa + "</li>";

        document.getElementById("tarefa").value = "";
    }
}

function limparLista() {
    document.getElementById("lista").innerHTML = "";
}
