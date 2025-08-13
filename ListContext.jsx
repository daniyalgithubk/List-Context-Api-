import { createContext , useState} from "react";

export const ListContext = createContext();


const ListContextProvider = ({children}) => {
    const [todo , setTodo] = useState([])
    const [data , setData] = useState("")
    const [editIndex , setEditIndex] = useState(null)

    return(
        <ListContext.Provider value={{todo , setTodo , data , setData , editIndex , setEditIndex}}>
            {children}
        </ListContext.Provider>
    )
}

export default ListContextProvider;
