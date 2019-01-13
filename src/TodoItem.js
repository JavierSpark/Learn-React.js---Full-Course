import React from "react"
import "../src/style.css"

function TodoItem(props) {
    return (
        <div className = "Todo-item">
            <input type="checkbox" onClick={() => console.log("Changed")} checked={props.toDo.completed} /> 
            <p>{props.toDo.text}</p>
        </div>
    )
}

export default TodoItem