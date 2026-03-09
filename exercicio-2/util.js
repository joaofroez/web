import express from 'express';

const app = express();

app.use(express.json());

// Endpoint 1: Somar números de um array. O endpoint deve receber um array por body e somar todos os items do mesmo.
app.post('/utils/sum-array', (req, res) => {
    const list = req.body;
    let sum = 0;
    
    for(const num of list){
        sum += num;
    }
    return res.status(200).json({Soma: sum});

});

// Endpoint 2: Encontrar o maior número do array. O endpoint deve receber um array e pesquisar qual é o maior número dentro dele.
app.post('/utils/max-number', (req, res) => {
    const list = req.body;

    if (!Array.isArray(list) || list.length === 0) {
        return res.status(400).json({ message: 'A lista não pode estar vazia' });
    }

    let largestNumber = list[0];

    for (const num of list) {
        if (num > largestNumber) {
            largestNumber = num;
        }
    }

    return res.status(200).json({maior_numero: largestNumber });
});

// Endpoint 3: Calcular a média de um array. O endpoint deve receber um array de números por body e retornar a média dos valores.
app.post('/utils/average', (req, res) => {
    const list = req.body;

    if (!Array.isArray(list) || list.length === 0) {
        return res.status(400).json({ message: 'A lista não pode estar vazia' });
    }

    const soma = list.reduce((numSoma, num) => numSoma + num, 0);
    const media = soma / list.length;

    return res.status(200).json({ media: media });
});

// Endpoint 4: Ordenar um array. O endpoint deve receber um array de números por body e retornar o array ordenado em ordem crescente.
app.post('/utils/sort-array', (req, res) => {
    const list = req.body;

    if (!Array.isArray(list) || list.length === 0) {
        return res.status(400).json({ message: 'A lista não pode estar vazia' });
    }

    list.sort((a, b) => a - b);

    return res.status(200).json({ numeros_ordenados: list });
});

// Endpoint 5: Remover números duplicados. O endpoint deve receber um array de números por body e retornar o array sem valores repetidos.
app.post('/utils/remove-duplicates', (req, res) => {
    const list = req.body;

    if (!Array.isArray(list) || list.length === 0) {
        return res.status(400).json({ message: 'A lista não pode estar vazia' });
    }

    const unique = [...new Set(list)];

    return res.status(200).json({ array_sem_duplicados: unique });
});

//Endpoint 6: Contar quantidade de elementos no array. O endpoint deve receber um array por body e retornar quantos elementos existem nele.
app.post('/utils/count-items', (req, res) => {
    const list = req.body;

    if (!Array.isArray(list)) {
        return res.status(400).json({ message: 'O body deve ser um array' });
    }

    const count = list.length;

    return res.status(200).json({ quantidade: count });
});

                
app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});