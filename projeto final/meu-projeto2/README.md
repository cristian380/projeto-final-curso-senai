1. JSON Server (Local e Rápido)
➡ O que é:

Um servidor falso de API REST que roda localmente com um arquivo .json.

Ideal para quem está desenvolvendo front-end e precisa de uma API que responda com dados reais (GET, POST, PUT, DELETE, etc.).

➡ Exemplo:

Rodar a primeira vez no terminal o comando no terminal:  
npm install json-serve


Em seguida você cria um arquivo db.json com:

{
  "pessoas": [ ],

  "usuarios": [
    { "id": "1", "usuario": "admin", "senha": "123456" },
    { "id": "2", "usuario": "aluno", "senha": "senha123" }
  ]
}


E roda:
npx json-server --watch db.json --port 3001


Acesse e veja os endpoints:
GET http://localhost:3001/usuarios
POST http://localhost:3001/usuarios



Após rodar o json-server, ABRA UM NOVO TERMINAL e rode a aplicação com: 
npm run dev

Agora ao cadastrar no sistema aparecem os dados no formato Json que iriam ao Back-End no endpoint e no arquivo bd.json que simula um banco de dados