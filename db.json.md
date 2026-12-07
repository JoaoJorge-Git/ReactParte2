# db.json: anotações

> O formato JSON **não aceita comentários**. Se você escrever comentários dentro do `db.json`, o json-server não consegue ler o arquivo. Por isso, as anotações ficam neste arquivo separado.

## O que é

O `db.json` funciona como um "banco de dados" falso para o **json-server**. O json-server é uma ferramenta de desenvolvimento que cria uma API REST a partir de um arquivo JSON, sem precisar escrever um backend de verdade.

Para iniciar o servidor:

```bash
npm run server   # = json-server -p3001 --watch db.json
```

- `-p3001`: usa a porta 3001. A porta 3000 já é usada pelo React (`npm start`).
- `--watch`: se você editar o `db.json` à mão, o servidor recarrega os dados.

## Como a estrutura vira rotas

```json
{
  "notes": [ { "id": 1, "content": "...", "important": true }, ... ]
}
```

| Parte do JSON | O que vira na API |
|---|---|
| Chave de 1º nível `"notes"` | Recurso/rota `http://localhost:3001/notes` |
| Cada objeto do array | Um item, acessível por id: `http://localhost:3001/notes/1` |
| `id` | Identificador único (o App usa como `key` na lista) |
| `content` | Texto da nota (exibido pelo componente `Note`) |
| `important` | Booleano usado pelo filtro "show important" |

Você pode abrir essas URLs direto no navegador e ver o JSON de resposta.

## Onde ele entra na ordem dos eventos

1. O App renderiza com `notes = []`.
2. O `useEffect` faz `axios.get('http://localhost:3001/notes')`.
3. O json-server lê o array `"notes"` deste arquivo e responde com ele.
4. O axios converte a resposta para um array JS (`response.data`), e o App chama `setNotes`.
5. O App renderiza de novo com as notas.

## Observações

- Na parte **2c**, as notas criadas pelo formulário **não** são gravadas aqui. Elas existem só no estado do React. O envio ao servidor (`axios.post`) é assunto da **parte 2d**. A partir daí, o json-server passa a escrever neste arquivo.
- Uma rota que não existe aqui (ex.: `/foobar`) retorna **404**, e a Promise do axios é rejeitada.
