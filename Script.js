function converter() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidade1 = document.getElementById("unidade1").value;
    const unidade2 = document.getElementById("unidade2").value;
    
    if (isNaN(valor)) { //caso o valor não seja numérico, envia um alerta
        alert('Por favor insira um valor numérico válido.');
        return;
    }

        // Impedir valores abaixo do zero absoluto
    if (unidade1 === "Kelvin" && valor < 0) {
        alert("A temperatura em Kelvin não pode ser negativa! (mínimo = 0 K)");
        document.getElementById("resultado").value = ""; //faz com que não aparea resultado
        document.getElementById("caixa2").style.backgroundColor = ""; // limpa cor
        return;
    }

    if (unidade1 === "Celsius" && valor < -273.15) {
        alert("Temperatura inferior ao zero absoluto! (mínimo = -273,15 °C)");
        document.getElementById("resultado").value = "";
        document.getElementById("caixa2").style.backgroundColor = "";
        return;
    }

    if (unidade1 === "Fahrenheit" && valor < -459.67) {
        alert("Temperatura inferior ao zero absoluto! (mínimo = -459,67 °F)");
        document.getElementById("resultado").value = "";
        document.getElementById("caixa2").style.backgroundColor = "";
        return;
    }

    
    // Converter o valor de entrada para Celsius como base
    let valorEmCelsius; //let- declarar uma variável que pode mudar de valor
    switch (unidade1) { //switch- estrutura de controlo que permite selecionar entre várias opções
        case "Celsius": //case- define uma opção possivel dentro do switch (é tipo um if)
            valorEmCelsius = valor;
            break;
            
        case "Fahrenheit":
            valorEmCelsius = (valor - 32) * 5 / 9;
            break; //break interrompe a execução do switch

        case "Kelvin":
            valorEmCelsius = valor - 273.15;
            break;
    }

    // Converter de Celsius para a unidade de saída
    let valorConvertido;
    switch (unidade2) {
        case "Celsius":
            valorConvertido = valorEmCelsius;
            break;

        case "Fahrenheit":
            valorConvertido = (valorEmCelsius * 9 / 5) + 32;
            break;

        case "Kelvin":
            valorConvertido = valorEmCelsius + 273.15;
            break;
    }

    // Mostrar o resultado formatado
    document.getElementById("resultado").value = `${valorConvertido.toFixed(2)} ${simbolo(unidade2)}`;
}


//função que coloca os valores nas três unidades na tabela em baixo
function organizar() { 
    // Se valor vazio ou não numérico, limpar os campos- para não aparecer NaN
    if (valor === "" || isNaN(parseFloat(valor))) {
        document.getElementById("rescel").value = "";
        document.getElementById("resfar").value = "";
        document.getElementById("reskel").value = "";
        return;
    }

    const valor = parseFloat(document.getElementById("valor").value);
    let valorEmCelsius
    valorEmCelsius = valor;

    document.getElementById("rescel").value = valorEmCelsius.toFixed(2)
    document.getElementById("resfar").value = ((valorEmCelsius * 9 / 5) + 32).toFixed(2)
    document.getElementById("reskel").value = (valorEmCelsius + 273.15).toFixed(2)
}


//função que muda a cor de fundo conforme a temperatura
function cor()  {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidade1 = document.getElementById("unidade1").value;
    let valorEmCelsius;

    // Converter para Celsius primeiro
    switch (unidade1) {
        case "Celsius":
            valorEmCelsius = valor;
            break;

        case "Fahrenheit":
            valorEmCelsius = (valor - 32) * 5 / 9;
            break;

        case "Kelvin":
            valorEmCelsius = valor - 273.15;
            break;
    }
   

    // Mudar a cor de fundo com base na temperatura em Celsius
    if (valorEmCelsius < 10) {
        document.body.style.backgroundColor = "hsla(192, 61%, 69%, 0.88)"; //temperaturas abaixo de 10°C

    } else if (valorEmCelsius >= 10 && valorEmCelsius <= 30) {
        document.body.style.backgroundColor = "hsla(56, 78%, 66%, 0.88)"; //temperaturas entre 10°C e 30°C
        
    } else if (valorEmCelsius > 30)  {
        document.body.style.backgroundColor = "hsla(7, 56%, 50%, 0.88)"; //temperaturas acima de 30°C
    }
}
//não é necessário mudar o fundo do cabeçalho porque a sua cor tem elevada transparência então a cor de fundo do corpo ainda é visível


// Função auxiliar para mostrar os símbolos bonitos
function simbolo(unidade) {
    switch (unidade) {
        case "Celsius": return "°C";
        case "Fahrenheit": return "°F";
        case "Kelvin": return "K";
    }
}


// Permitir acionar a conversão com a tecla shift
document.getElementById("valor").addEventListener("keydown", (event) => {
    if (event.key === "Shift") {
        converter();
        organizar();
        cor();
    }
});


function organizar() {
    const raw = parseFloat(document.getElementById("valor").value);
    if (isNaN(raw)) {
        // limpa os campos se não for número (ou podia alertar)
        document.getElementById("rescel").value = "";
        document.getElementById("resfar").value = "";
        document.getElementById("reskel").value = "";
        return;
    }

    const unidade1 = document.getElementById("unidade1").value;
    let valorEmCelsius;

    // Converter valor de entrada para Celsius (base)
    switch (unidade1) {
        case "Celsius":
            valorEmCelsius = raw;
            break;
        case "Fahrenheit":
            valorEmCelsius = (raw - 32) * 5 / 9;
            break;
        case "Kelvin":
            valorEmCelsius = raw - 273.15;
            break;
        default:
            valorEmCelsius = raw;
    }

    // Preencher a tabela com os 3 valores (formatados)
    document.getElementById("rescel").value = valorEmCelsius.toFixed(2);
    document.getElementById("resfar").value = ((valorEmCelsius * 9 / 5) + 32).toFixed(2);
    document.getElementById("reskel").value = (valorEmCelsius + 273.15).toFixed(2);
}


document.getElementById("seta").addEventListener("click", function(event) { //quando se clica na seta
    if (event) event.preventDefault();  //para que o clike não dê refresh no site
    const s1 = document.getElementById("unidade1"); // vai buscar as unidades
    const s2 = document.getElementById("unidade2");
    const i1 = s1.selectedIndex;  //guarda as unidades
    const i2 = s2.selectedIndex;
    s1.selectedIndex = i2;  //inverte as unidades
    s2.selectedIndex = i1;
});

//função botão limpar- site volta ao início
function limpar() {
    // Limpa caixas principais
    document.getElementById("valor").value = "";
    document.getElementById("resultado").value = "";

    // Limpa tabela das três unidades
    document.getElementById("rescel").value = "";
    document.getElementById("resfar").value = "";
    document.getElementById("reskel").value = "";

    // Remove cor de fundo e volta ao original
    document.body.style.backgroundColor = "";
}