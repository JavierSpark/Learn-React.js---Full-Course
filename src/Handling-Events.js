import React from "react"

function handleClick() {
    console.log("Clicked")    
}

function handleHover() {
    console.log("Hovered")    
}


function HandlingEvents() {
    return (
        <div>
            <img onMouseOver ={handleHover} src ="https://www.fillmurray.com/200/200"/>
            <br />
            <br />
            <button onClick={handleClick}>Click me</button>
            {/* <button onMouseOver={() => console.log("Clicked")}>Click me</button> Using an arrow function instead*/}
        </div>
        
    )
}

export default HandlingEvents