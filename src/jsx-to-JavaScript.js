import React from "react"
import ReactDOM from "react-dom"

function App() { // This is JS
    const firstName = "Chung-Ha"
    const lastName = "Kim"
    const date = new Date()
    const hours = date.getHours()
    let timeOfDay
    
    if (hours < 12) {
        timeOfDay = "morning"        
    }
    else if (hours >= 12 && hours < 17) {
        timeOfDay = "afternoon"        
    } else {
        timeOfDay = "night"        
    }

    return ( //JSX 
        <h1>Good {` ${timeOfDay} ${lastName} ${firstName} ` } </h1> // JS code grapped on {} inside JSX
    )
}

ReactDOM.render(<App/>,document.getElementById('root'))

