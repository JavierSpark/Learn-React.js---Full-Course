import React from "react"
import "../src/style.css"

function TodoItem(props) {
    return (
        <div className = {props.toDo.completed ?  "Completed-item" :  "Todo-item" }>
            <input 
                type="checkbox" 
                onChange={() => props.handleChange(props.toDo.id) } 
                checked={props.toDo.completed}                 
            /> 
        <p>{props.toDo.text}</p>
        </div>
    )
}

export default TodoItem