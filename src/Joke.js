import React from "react"
import "../src/style.css"

function Joke(props) {
    return (
        <div className = "todo-list">
        <h2 style = {{display : props.question ? "block" : "none"}}>{props.question} : </h2>
        <h1 style = {{color : props.question ? "" : "blue" }}>{props.punchLine}!!!</h1>
        </div>
    )   
}
export default Joke