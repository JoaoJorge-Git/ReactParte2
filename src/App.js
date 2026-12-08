/*
 * =============================================================================
 *  App.js — Partes 2c e 2d: obtendo e alterando dados no servidor
 * =============================================================================
 *
 *  O QUE ESTE COMPONENTE FAZ
 *  -------------------------
 *  - Busca a lista de notas no json-server (http://localhost:3001/notes),
 *    que lê e grava os dados no arquivo db.json.
 *  - Mostra as notas numa lista, com um botão para alternar entre
 *    "todas" e "só as importantes".
 *  - Cria notas novas (POST) e troca a importância de uma nota (PUT).
 *    As mudanças são salvas no servidor e continuam lá ao recarregar a página.
 *
 *  ONDE FICA A COMUNICAÇÃO COM O SERVIDOR (2d)
 *  -------------------------------------------
 *  O App NÃO usa o axios diretamente. Todas as requisições ficam no módulo
 *  src/services/notes.js:
 *      noteService.getAll()          -> GET  /notes
 *      noteService.create(nota)      -> POST /notes
 *      noteService.update(id, nota)  -> PUT  /notes/:id
 *  Cada função devolve uma Promise que já entrega response.data, ou seja,
 *  só os dados. Assim o App fica mais simples e, se a URL ou a biblioteca
 *  HTTP mudar, só o módulo de serviço precisa ser alterado.
 *
 *  ORDEM DOS EVENTOS AO ABRIR A PÁGINA (2c)
 *  ----------------------------------------
 *  Abra o console do navegador (F12) e você verá algo assim:
 *
 *      render 0 notes
 *      effect (efeito)
 *      promise fulfilled (promessa resolvida)
 *      render 3 notes
 *
 *  1) PRIMEIRA RENDERIZAÇÃO: useState([]) cria `notes` VAZIO, e a tela
 *     aparece sem dados -> "render 0 notes". O efeito ainda não rodou.
 *  2) O EFEITO RODA: logo DEPOIS de a tela ser desenhada, o React executa o
 *     useEffect -> "effect (efeito)". noteService.getAll() dispara o GET e
 *     devolve NA HORA uma Promise pendente. O código não espera a resposta.
 *  3) A REQUISIÇÃO VIAJA (assíncrono): a página continua funcionando.
 *  4) A PROMISE É RESOLVIDA: o servidor responde e o .then roda
 *     -> "promise fulfilled (promessa resolvida)".
 *  5) setNotes(initialNotes) AGENDA UMA NOVA RENDERIZAÇÃO -> "render 3 notes".
 *  6) O EFEITO NÃO RODA DE NOVO, por causa do [] no useEffect.
 *
 *  ORDEM DOS EVENTOS AO CRIAR OU ALTERAR UMA NOTA (2d)
 *  ---------------------------------------------------
 *  Criar:    enviar o form -> addNote -> noteService.create (POST)
 *            -> o servidor gera o id e devolve a nota -> setNotes(concat)
 *            -> nova renderização.
 *  Alterar:  clicar em "make important" -> o Note chama a prop
 *            toggleImportanceOf -> o App chama toggleImportanceOf(id)
 *            -> noteService.update (PUT) -> o servidor devolve a nota
 *            atualizada -> setNotes(map) -> nova renderização.
 *  Nos dois casos, o estado só é atualizado DENTRO do .then, ou seja,
 *  depois que o servidor confirma. Se a requisição falhar, a tela não
 *  mostra algo que não foi salvo. O tratamento de erros (.catch) é a 2e.
 *
 *  COMO RODAR
 *  ----------
 *  Terminal 1:  npm run server   (json-server na porta 3001, lendo db.json)
 *  Terminal 2:  npm start        (app React na porta 3000)
 * =============================================================================
 */

import { useState, useEffect } from 'react'
import Note from './components/Note'
import Notification from './components/alert'
import noteService from './services/notes' // Única parte do app que fala com o servidor
import './index.css'

const App = () => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [showAll, setShowAll] = useState(true)
  const [errorMessage, setErrorMessage] = useState('Algum erro ocorreu')

  // ---------------------------------------------------------------------------
  // EFEITO (useEffect): buscar dados do servidor
  // "Efeito colateral" é qualquer coisa que sai do mundo da renderização,
  // como buscar dados, usar timers ou mexer direto no DOM. No React, isso
  // não deve ser feito no corpo do componente, e sim dentro de um useEffect.
  // ---------------------------------------------------------------------------

  // [] = roda só uma vez, depois da primeira renderização.
  // Sem ele, o efeito rodaria a cada renderização e geraria um loop infinito
  // de requisições (efeito -> GET -> setNotes -> renderização -> efeito...).
  useEffect(() => {
    console.log('effect (efeito)')
    noteService
      .getAll()
      .then(initialNotes => {
        console.log('promise fulfilled (promessa resolvida)')
        setNotes(initialNotes)
      })
  }, [])

  const toggleImportanceOf = id => {   
    const note = notes.find(n => n.id === id)//Usa o find para achar a nota a ser modificada e atribui ela a variável
    const changedNote = {...note, important: !note.important }//Novo objeto que copia a nota e inverte a propriedade 'important'
    
    noteService
      .update(id, changedNote)
      .then(returnedNote => {
        setNotes(notes.map(note => note.id !== id ? note : returnedNote))
      })
      .catch(error => {
        setErrorMessage(
          `A nota '${note.content}' ja foi removida do servidor`
        )
        setTimeout(() => {
          setErrorMessage(null)
        }, 5000)
        setNotes(notes.filter(n => n.id !== id))
      })
  }

  // Mostra no console a cada renderização, para observar a ordem dos eventos.
  console.log('render', notes.length, 'notes')

  // ---------------------------------------------------------------------------
  // MANIPULADORES DE EVENTOS (event handlers)
  // ---------------------------------------------------------------------------

  // Chamado quando o formulário é enviado (clique em "save"ß ou Enter).
  const addNote = event => {
    // Por padrão, enviar um <form> recarrega a página. Isso apagaria todo
    // o estado do React. preventDefault() impede esse comportamento.
    event.preventDefault()

    // Monta a nova nota a partir do texto digitado (estado newNote).
    const noteObject = {
      content: newNote,
      important: Math.random() < 0.5, // 50% de chance de ser importante (só para exemplo)
      // Sem id: quem gera o id é o servidor, e ele vem em returnedNote.
    }

    noteService
      .create(noteObject)
      .then(returnedNote => {
        setNotes(notes.concat(returnedNote))
        setNewNote('')
      })
  }

  // Chamado a CADA tecla digitada no <input>.
  // Sincroniza o que o usuário digita com o estado newNote. Sem isso, o input
  // controlado ficaria "travado", porque o value dele vem sempre do estado.
  const handleNoteChange = (event) => {
    console.log(event.target.value)
    setNewNote(event.target.value)
  }

  // ---------------------------------------------------------------------------
  // VALOR DERIVADO DO ESTADO
  // notesToShow não é um estado: é recalculado a cada renderização a partir
  // de `notes` e `showAll`. Não é preciso um useState para isso.
  // ---------------------------------------------------------------------------
  // Operador condicional (ternário):  condição ? valorSeVerdadeiro : valorSeFalso
  // - showAll === true  -> todas as notas
  // - showAll === false -> filter cria um novo array só com as importantes
  const notesToShow = showAll
    ? notes
    : notes.filter(note => note.important === true)

  // ---------------------------------------------------------------------------
  // JSX: o que aparece na tela
  // ---------------------------------------------------------------------------
  return (
    <div>
      <h1>Notes</h1>
      <Notification message={errorMessage} />
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? 'important' : 'all'}
        </button>
      </div>

      <ul>
        {/* map transforma cada objeto nota em um componente <Note>.
            Cada <Note> já devolve o seu próprio <li className='note'>,
            então o map fica direto dentro do <ul>.
            A prop `key` é obrigatória em listas: ela ajuda o React a saber
            qual item mudou, entrou ou saiu. Use um valor único e estável,
            como o id, e evite usar o índice do array. */}
        {notesToShow.map(note =>
          <Note
            key={note.id}
            note={note}
            toggleImportanceOf={() => toggleImportanceOf(note.id)}
          />
        )}
      </ul>

      {/* onSubmit no <form> (e não onClick no botão) também pega o envio
          feito com a tecla Enter. */}
      <form onSubmit={addNote}>
        <input
          value={newNote}            // o valor exibido vem do estado...
          onChange={handleNoteChange} // ...e cada digitação atualiza o estado
        />
        <button type="submit">save</button>
      </form>
    </div>
  )
}

export default App
