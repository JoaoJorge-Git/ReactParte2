/*
 * =============================================================================
 *  index.js — ponto de entrada da aplicação
 * =============================================================================
 *  É o primeiro arquivo JavaScript executado. A única função dele é
 *  "montar" o componente raiz <App /> dentro da <div id="root">, que fica
 *  em public/index.html. Todo o resto acontece dentro do App.
 *
 *  Na versão final (ativa, lá embaixo), a busca de dados fica DENTRO do
 *  App, num useEffect. Os blocos comentados abaixo são a evolução mostrada
 *  na parte 2c e foram mantidos como referência de estudo.
 * =============================================================================
 */

// Desde o React 17, o JSX não exige mais `import React from 'react'`.
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Os imports abaixo só são usados pelos exemplos comentados.
// Se quiser testar algum deles, descomente o import junto.
// import axios from 'axios'

/* -----------------------------------------------------------------------------
 * EXEMPLO 1 — O que é uma Promise
 * -----------------------------------------------------------------------------
 * axios.get NÃO devolve os dados: devolve uma Promise, um objeto que
 * representa uma operação assíncrona. Ela pode estar em 3 estados:
 *   - pending   (pendente): a resposta ainda não chegou
 *   - fulfilled (resolvida): deu certo, e o valor está disponível
 *   - rejected  (rejeitada): deu erro (servidor fora do ar, 404 etc.)
 *
 * const promise = axios.get('http://localhost:3001/notes')
 * console.log(promise) // -> Promise { <pending> }
 *
 * // .then registra uma função para ser chamada QUANDO a promise resolver.
 * promise.then((response) => {
 *   console.log(response) // objeto com data, status, headers...
 * })
 *
 * -----------------------------------------------------------------------------
 * EXEMPLO 2 — Promise rejeitada
 * -----------------------------------------------------------------------------
 * A rota /foobar não existe no db.json, então o servidor responde 404, e
 * a Promise é REJEITADA. O .then NÃO é executado e o erro aparece no
 * console. Para tratar o erro seria preciso usar .catch (parte 2e).
 *
 * const promise2 = axios.get('http://localhost:3001/foobar')
 * promise2.then((response2) => {
 *   console.log(response2) // nunca roda
 * })
 *
 * -----------------------------------------------------------------------------
 * EXEMPLO 3 — Buscar os dados ANTES de renderizar (abordagem inicial)
 * -----------------------------------------------------------------------------
 * Funciona, mas tem problemas:
 *   - A tela fica em branco até o servidor responder.
 *   - O App recebe as notas por props e não "controla" a busca.
 * Por isso o curso move essa lógica para dentro do App com useEffect,
 * que é a versão ativa no fim deste arquivo.
 *
 * axios.get('http://localhost:3001/notes').then((response) => {
 *   const notes = response.data
 *   ReactDOM.createRoot(document.getElementById('root')).render(
 *     <App notes={notes} />
 *   )
 * })
 *
 * -----------------------------------------------------------------------------
 * EXEMPLO 4 — Dados fixos no código (partes 2a/2b, antes do servidor)
 * -----------------------------------------------------------------------------
 * Antes do json-server, as notas eram um array escrito direto no código e
 * passado ao App via props: <App notes={notes} />.
 * Hoje esses mesmos dados ficam no db.json.
 *
 * const notes = [
 *   { id: 1, content: 'HTML é fácil', important: true },
 *   { id: 2, content: 'O navegador só pode executar JavaScript', important: false },
 *   { id: 3, content: 'GET e POST são os métodos mais importantes do protocolo HTTP', important: true },
 * ]
 * ----------------------------------------------------------------------------- */

// VERSÃO ATIVA:
// 1) document.getElementById('root') encontra a <div id="root"> do index.html
// 2) createRoot cria a "raiz" do React nesse elemento
// 3) render(<App />) desenha o App ali. A busca de dados acontece dentro
//    do App (veja a "ordem dos eventos" no topo do App.js).
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
