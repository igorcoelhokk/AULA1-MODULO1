import express from 'express';


const host = '0.0.0.0';
const porta = 3000;

const server = express(); //cria o servidor http express



server.get('/', (req, res) => {
    res.send(`
        <h1>Por favor, forneça os seguintes dados:</h1>
        <ul>
            <li>Idade</li>
            <li>Sexo</li>
            <li>Salário Base</li>
            <li>Ano de Contratação</li>
            <li>Matrícula</li>
        </ul>
    `);
});

server.get('/confirmar', (req, res) => {

    let mat = Number (req.query.mat), idade = Number (req.query.idade), ano_cont = Number (req.query.ano_cont), ano_atual = 2026, tempo_emp;
    let sexo = req.query.sexo;
    let sal_base = Number (req.query.sal_base), sal_novo, reajuste = 0, desc, acresc;

    tempo_emp = ano_atual - ano_cont;

    if (idade >= 18 && idade <= 39) {
      if (sexo == 'M')
      {reajuste = 0.10; desc = 10; acresc = 17;} 
        else 
        {reajuste = 0.08; desc = 11; acresc = 16;}
    }

    else if (idade >= 40 && idade <= 69) {
        if (sexo == 'M')
        {reajuste = 0.08; desc = 5; acresc = 15;}
        else
        {reajuste = 0.10; desc = 7; acresc = 14;}
    }

    else if (idade >= 70 && idade <= 99) {
        if (sexo == 'M')
        {reajuste = 0.15; desc = 15; acresc = 13;}
        else
        {reajuste = 0.17; desc = 17; acresc = 12;}
    }

        sal_novo = sal_base + (sal_base * reajuste);

        if (tempo_emp <= 10)
        {sal_novo -= desc;}
        else
        {sal_novo += acresc;}




    res.write(`
        <!doctype html>
        <html lang="pt-BR">
        <head>
            <meta charset="utf-8">
            <title>Resultado</title>
        </head>
        <body>
            <h2>Resultado</h2>
            <p>Matrícula: ${mat}</p>
            <p>Idade: ${idade}</p>
            <p>Sexo: ${sexo}</p>
            <p>Salário Base: R$ ${sal_base ? sal_base.toFixed(2) : '0.00'}</p>
            <p>Ano de Contratação: ${ano_cont}</p>
            <p>Ano Atual: ${ano_atual}</p>
            <p>Tempo de Empresa: ${tempo_emp} anos</p>
            <h3>Novo Salário: R$ ${sal_novo ? sal_novo.toFixed(2) : '0.00'}</h3>
            <p>Reajuste: ${reajuste ? reajuste.toFixed(1) : '0'}%</p>
            <p>Desconto: R$ ${desc ? desc.toFixed(2) : '0.00'}</p>
            <p>Acréscimo: R$ ${acresc ? acresc.toFixed(2) : '0.00'}</p>
        </body>
        </html>

    `)
    res.end();

})


server.listen(porta, host,  () => {
    console.log(`Servidor exculta em http://${host}:${porta}`);
});

