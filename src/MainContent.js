import React from "react"
import "../src/style.css"

function MainContent() {
    return (
        <div className= "content">
        <nav>             
            <ul> 
                <li>1</li>{/*This is an element */}
                <li>2</li>
                <li>3</li>
            </ul>
        </nav>
        <main>
            <p>This is where most of my content will go</p> 
        </main>
        </div>
    )
}
export default  MainContent