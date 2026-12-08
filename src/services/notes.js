import axios from 'axios'
const baseURL = 'http://localhost:3001/notes'

const getAll = () => {
    const request = axios.get(baseURL)
    return request.then(response => response.data)
}

/*const getAll = () => {
    const request = axios.get(baseURL)
    const nonExisting = {
        id: 10000,
        content: 'This not is not saved to server',
        important: true,
    }
    return request.then(response => response.data.concat(nonExisting))
}*/

const create = newObject => {
    const request = axios.post(baseURL, newObject)
    return request.then(response => response.data)
}

const update = (id, newObject) => {
    const request = axios.put(`${baseURL}/${id}`, newObject)
    return request.then(response => response.data)
}

// Sintaxe curta: { getAll } é o mesmo que { getAll: getAll }.
// O objeto ganha um nome antes do export para evitar o aviso do ESLint
// "import/no-anonymous-default-export".
const noteService = { getAll, create, update }

export default noteService