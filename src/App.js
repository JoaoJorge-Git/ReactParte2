import { useState } from 'react'
import Note from './components/Note';

const App = (props) => {
  const [notes, setNotes] = useState(props.notes)
  const [newNote, setNewNote] = useState ('')
  const [showAll, setShowAll] = useState(true)

  const addNote = (event) => {//Adicionando um formulário HTML
    event.preventDefault()
    const noteObject = {//Recebe conteudo do newNote
      content: newNote,
      important: Math.random() < 0.5,
      id: notes.length + 1,
    }

    setNotes(notes.concat(noteObject))
    setNewNote('')
    //console.log('botão clicado', event.target)
  }

  const handleNoteChange = (event) => {
    //Gerenciador de evento que sincroniza as mudanças feitas na entrada
    console.log(event.target.value)
    setNewNote(event.target.value)
  }

  const notesToShow = showAll //Operador condicional
  ? notes
  : notes.filter(note => note.important === true)
  //Se o valor de showAll for falso, a varíavel notesToShow será atribuda 
  //a uma lista que contém somente as notas com a propriedade important definida como true
  

  return (
    <div>
      <h1>Notes</h1>
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? 'important' : 'all' }
        </button>
      </div>
      <ul>
        {notesToShow.map(note => 
          <Note key={note.id} note={note} />
        )}
      </ul>
      <form onSubmit={addNote}>
        <input 
          value={newNote}
          onChange={handleNoteChange}
        />
        <button type="submit">save</button>
      </form>
    </div>
  )
}

export default App