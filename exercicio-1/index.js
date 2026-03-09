const express = require('express');
const app = express();

app.use(express.json());

let alunos = [];
let cursos = [];

let countAlunoID = 1;
let countCursoID = 1;

app.get('/alunos', (req, res) => {
    return res.status(200).json(alunos);
});

app.post('/alunos', (req, res) => {
    const { nome, matricula, cursos } = req.body;

    if ( nome && matricula && cursos){
        const aluno = {
            id: countAlunoID++,
            nome,
            matricula,
            cursos
        }
        alunos.push(aluno);
        return res.status(201).json(alunos);
    }
    return res.status(400).json({ message: 'Dados incompletos' });
});

app.get('/aluno/:id', (req, res) => {
    const { id } = req.params;
    const aluno = alunos.find(aluno => aluno.id == id);

    if(aluno){
        return res.status(200).json(aluno);
    }
    return res.status(404).json({ message: 'Aluno não encontrado' });
});

app.patch('/aluno/:id', (req, res) => {
    const { id } = req.params;
    const { nome, matricula, cursos } = req.body;

    const aluno = alunos.find(aluno => aluno.id == id);

    if(aluno){
        aluno.nome = nome ? nome : aluno.nome;
        aluno.matricula = matricula ? matricula : aluno.matricula;
        aluno.cursos = cursos ? cursos : aluno.cursos;

        return res.status(200).json(aluno);
    }

    return res.status(404).json({ message: 'Aluno não encontrado' });
});

app.put('/aluno/:id', (req, res) => {
    const { id } = req.params;
    const { nome, matricula, cursos } = req.body;
    const index = alunos.findIndex(aluno => aluno.id == id);
    const aluno = alunos[index];
   
    if(!aluno){
        return res.status(404).json({ message: 'Aluno não encontrado' });
    }

    if (nome && matricula){
            const alunoAtualizado = {
            id: aluno.id,
            nome,
            matricula,
            cursos: cursos ? cursos : []
        }
        
        alunos[index] = alunoAtualizado;
        return res.status(200).json(alunoAtualizado);
        
    }

    return res.status(400).json({ message: 'Dados incompletos ou inválidos' });
});

app.delete('/aluno/:id', (req, res) => {
    const { id } = req.params;
    const index = alunos.findIndex(aluno => aluno.id == id);
    if(index === -1){
        return res.status(404).json({ message: 'Aluno não encontrado' });
    }

    alunos.splice(index, 1);

    return res.status(200).json({message: 'Aluno removido com sucesso'});

    
});

app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});