/*
In the previous iteration of this todo list app, we pulled in todos data from a JSON file and mapped over it to display the todo items.

Eventually we'll want to be able to modify the data, which will only happen if we've "loaded" the data in to the component's state

Challenge: Change the <App /> component into a stateful class component and load the imported `todosData` into state.
*/

import React from "react"
import TodoItem from "./TodoItem";
import todosData from "../src/todosData"
import "../src/style.css";

class TodoApp4 extends React.Component {
    constructor() {
        super()
        this.state = {
            todos: todosData   
        }
    }

    render() {
        const ItemComponent = this.state.todos.map ((item) => <TodoItem toDo = {item}/>)    
        return (
            <div className= "Todo-list">
            {ItemComponent}
            </div>
        )
    }
}
export default TodoApp4 