import './App.css'
import List from './components/List'
import ListContextProvider from './context/ListContext'

function App() {
  

  return (
    <ListContextProvider>
     <List/>
    </ListContextProvider>
  )
}

export default App
