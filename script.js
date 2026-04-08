// carregar imóveis do navegador
let imoveis = JSON.parse(localStorage.getItem("imoveis")) || [];

// cadastrar imóvel
function cadastrar() {
    let titulo = document.getElementById("titulo").value;
    let preco = document.getElementById("preco").value;
    let imagem = document.getElementById("imagem").value;

    if (!titulo || !preco || !imagem) {
        alert("Preencha tudo!");
        return;
    }

    let novo = {
        titulo: titulo,
        preco: preco,
        imagem: imagem
    };

    imoveis.push(novo);

    localStorage.setItem("imoveis", JSON.stringify(imoveis));

    mostrar();
    carregarImoveis();
}

// mostrar no ADMIN
function mostrar() {
    let lista = document.getElementById("lista");

    if (!lista) return;

    lista.innerHTML = "";

    imoveis.forEach((item, index) => {
        lista.innerHTML += `
            <div class="card">
                <img src="${item.imagem}">
                <h3>${item.titulo}</h3>
                <p>${item.preco}</p>
                <button onclick="deletar(${index})">Excluir</button>
            </div>
        `;
    });
}

// mostrar no SITE (index.html)
function carregarImoveis() {
    let lista = document.getElementById("lista-imoveis");

    if (!lista) return;

    lista.innerHTML = "";

    imoveis.forEach(item => {
        lista.innerHTML += `
            <div class="card">
                <img src="${item.imagem}">
                <h3>${item.titulo}</h3>
                <p>${item.preco}</p>
            </div>
        `;
    });
}

// deletar imóvel
function deletar(index) {
    imoveis.splice(index, 1);

    localStorage.setItem("imoveis", JSON.stringify(imoveis));

    mostrar();
    carregarImoveis();
}

function logar() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("senha").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("logado", "true");
        window.location.href = "admin.html";
    } else {
        alert("Login incorreto!");
    }
}

if (window.location.pathname.includes("admin.html")) {
    let logado = localStorage.getItem("logado");

    if (logado !== "true") {
        alert("Acesso negado!");
        window.location.href = "login.html";
    }
}

function sair() {
    localStorage.removeItem("logado");
    window.location.href = "login.html";
}

// carregar tudo ao abrir
mostrar();
carregarImoveis();