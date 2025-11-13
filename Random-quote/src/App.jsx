import './App.css'
import { useState } from 'react';
const App = () => {

// function display()
// {
  let data = [{quote:" Never ask an elf for help; they might decide your better off dead, eh? ", author: "Christopher Paolini, Eldest"} ,{quote:"Life would be a great deal easier if dead things had the decency to remain dead.", author:"Doug MacLeod"},{quote:"Never Stop Learn", author:"Nickson Daniel"},{quote:"Do whatever u love, Love whatever u do", author:"Random MF"},{quote:"Eat more Sleep more", author:"The Fat Guy"}]

const [current, setCurrent] = useState(data[0]);

function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * data.length);
    setCurrent(data[randomIndex]);
  }
// }
  return (
    <div>
      <link rel="stylesheet" href="app.css" />
      <div className="container">
        <p id="quote">"{current.quote}"</p>
        <p id="author">-{current.author}-</p>
        <button id='button' onClick={showRandomQuote}>New Quote</button>
      </div>
    </div>
  )
}

export default App