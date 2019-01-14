/**
 * Let's make it so our checkbox can actually mark our todo as complete or incomplete!
 * This challenge is a little more involved than some of the past ones. Check the comments 
 * in the code for some help on accomplishing this one
 * 
 * Challenge: 
 * 1. Create an event handler in the App component for when the checkbox is clicked (which is an `onChange` event)
 *    a. This method will be the trickest part. Check the comments in the stubbed-out method below for some pseudocode to help guide you through this part
 * 2. Pass the method down to the TodoItem component
 * 3. In the TodoItem component, make it so when the `onChange` event happens, it calls the `handleChange` method and passes the id of the todo into the function
 */

import React from "react"
import TodoItem from "./TodoItem";
import todosData from "../src/todosData"
import "../src/style.css";

class TodoApp6 extends React.Component {
    constructor() {
        super()
        this.state = {
            todos: todosData
        }
        this.handleChange = this.handleChange.bind(this)
    }
    
    handleChange(id) {
        this.setState(prevstate => { // Returns an almost identical array of objects 
            const updateTodos = prevstate.todos.map(toDo => {
                if (toDo.id === id) { // except for the one with the id we're passing 
                    toDo.completed =! toDo.completed // it changes the completed state from true to false or false to true
                }
                return (
                    toDo
                )                 
            })
            return {
                todos : updateTodos // Returns the new array of objects
            }          
        })
    }
    
    render() {
        const ItemComponent = this.state.todos.map ((item) => <TodoItem key = {item.id} toDo = {item}  handleChange ={this.handleChange}  />)     
        return (
            <div className="Todo-list">
                {ItemComponent}
            </div>
        )    
    }
}

export default TodoApp6