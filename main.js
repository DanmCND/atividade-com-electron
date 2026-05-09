// Importar as dependências necessárias do Electron e do Node.js
const {app, BrowserWindow} = require("electron")

// Função para criar a janela principal da aplicação
function criarJanela() {
    const janela = new BrowserWindow({
        width: 800,
        height: 600,
        movable: false, // Impede que a janela seja movida
        frame: true, // Remove a barra de título e bordas da janela
        localtion: "center", // Centraliza a janela na tela
        closable: false, // Impede que a janela seja fechada
        resizable: false, // Impede que a janela seja redimensionada
        minimizable: false, // Impede que a janela seja minimizada
        maximizable: false, // Impede que a janela seja maximizada
    })

    // Carregar o arquivo HTML na janela
    janela.loadFile("index.html")
}

app.whenReady().then(criarJanela)