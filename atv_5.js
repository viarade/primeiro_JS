function login(){
    let nome = prompt("digite seu nome: ")
    let senha = prompt("digite sua senha: ")

    if(nome == "carlos" && senha == "12345"){
        alert("login aceito")
    }
    else if(nome == "carlos" || senha == "12345"){
        alert("senha ou nome errado")
    }
    else{
        alert("login nao aceito")
    }
}

login()