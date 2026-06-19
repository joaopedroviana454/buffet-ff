/*
Exercício: Planejamento de Churrasco – Buffet F&F

O Buffet F&F – Festa Feliz está em expansão e precisa de um sistema simples para
ajudar no planejamento de compras de alimentos para seus eventos, evitando
desperdícios e garantindo que não falte comida. Você foi contratado para desenvolver
um programa em JavaScript (executado no terminal com Node.js) para auxiliar nesse
processo.

O objetivo do sistema está em criar um programa que:

• Receba o número de convidados  
• Valide essa informação
• Calcule a quantidade de alimentos necessários
• Classifique o evento conforme o tamanho

Regras de negócio  

1. Quantidade mínima de convidados O buffet só aceita eventos com no mínimo
50 pessoas.  
Portanto:
• Se o número for menor que 50:
Exibir: Número insuficiente de convidados para contratar o buffet.

Caso contrário:
• Continuar o cálculo normalmente

2. Consumo por pessoa:
Cada convidado consome, em média:
• 300 gramas de carne 3 latas de refrigerante 1 doce

3. Margem de segurança:  
Para evitar falta de produtos:
• Acrescentar 6% a mais de carne  
• Acrescentar 9 latas extras de refrigerante (total)  
• Para doces: não há margem (1 por pessoa)

4. Classificação do evento (OBRIGATÓRIO)  
Após validar os dados, seu programa deve classificar o evento:
• Até 100 pessoas: Evento pequeno
• De 101 até 200: Evento médio  
• Acima de 200: Evento grande

Saída esperada

O programa deve exibir:

• Quantidade de carne (em kg)  
• Quantidade de refrigerantes (latas)  
• Quantidade de doces  
• Classificação do evento
Desenvolvimento adicional obrigatório:
Antes de programar, você deverá:  
• Criar um fluxograma
*/
const prompt = require("prompt-sync")();

let convidados = Number(prompt("Digite o numero de convidados: "));

if (convidados < 50) {

    console.log("Numero insuficiente de convidados para contratar o buffet.");

} else {

    // Carne
    let carneGramas = convidados * 300;
    carneGramas = carneGramas * 1.06; // +6%
    let carneKg = carneGramas / 1000;

    // Refrigerante
    let refrigerantes = (convidados * 3) + 9;

    // Doces
    let doces = convidados;

    // Classificação
    let classificacao;

    switch (true) {

        case (convidados <= 100):
            classificacao = "Evento pequeno";
            break;

        case (convidados <= 200):
            classificacao = "Evento medio";
            break;

        default:
            classificacao = "Evento grande";
    }

    console.log("\n===== PLANEJAMENTO DO CHURRASCO =====");
    console.log("Carne: " + carneKg.toFixed(2) + " kg");
    console.log("Refrigerantes: " + refrigerantes + " latas");
    console.log("Doces: " + doces);
    console.log("Classificacao: " + classificacao);
}