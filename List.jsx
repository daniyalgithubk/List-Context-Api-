import React , {useContext} from 'react'
import { ListContext } from '../context/ListContext'
import { FaEdit  } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const List = () => {
const {todo , setTodo , data , setData , editIndex , setEditIndex} = useContext(ListContext)

const handleChange = (e) => {
  setData(e.target.value)
}

const handleClick = () => {
  if(data.trim() == '') return;
  if(editIndex !== null){
    const updatedTodos = [...todo];
    updatedTodos[editIndex] = data;
    setTodo(updatedTodos);
  }else{
    setTodo([...todo , data]);
  }

  setData('')
  setEditIndex(null)
}

const handleEdit = (item , index) => {
  setData(item)
  setEditIndex(index)

}

const handleDelete = (indexToDelete) => {
  const newTodos = todo.filter((_, index) => index !== indexToDelete);
  setTodo(newTodos);
}


const handleToggle = (index) => {
  const updatedTodos = [...todo];
  updatedTodos[index].completed = !updatedTodos[index].completed;
  setTodo(updatedTodos);


}

  return (
    <div className="container">
        <h1>List</h1>
        <div style={{display:"flex" , justifyContent:"space-between"}}>
           <input placeholder="Add your Todo here"  onChange={handleChange} value={data} style={{height:"40px", width:"500px"}}/>
           <button style={{color:"white", backgroundColor:"green"}} onClick={handleClick}>Add Todo</button>
        </div>
       
        <div>
          <ul>
             {todo.map((item , index) => (
              <li key={index} style={{display:"flex" , justifyContent:"space-between" , alignItems:"center"}} >
                <span>{item}</span>
                 <span style={{padding:"10px", paddingLeft:"5px"}}>
                 <button onClick={handleToggle(index)}
                  style={{ color: "white", backgroundColor: item.completed ? "orange" : "green", marginRight: "5px" }}
                 >{item.completed ? "undo" : "Completed"}</button>
               <button onClick={() => handleEdit(item , index)} style={{color:"white" , backgroundColor:"blue"}}><FaEdit /></button>
               <button onClick={() => handleDelete(index)} style={{color:"white" , backgroundColor:"red"}}><MdDelete /></button>
              </span>

              </li>
             ))}
          </ul>
          </div>
       
       
        
    </div>
  )
}

export default List