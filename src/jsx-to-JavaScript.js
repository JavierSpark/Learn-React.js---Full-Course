import React from "react"
import ReactDOM from "react-dom"

function App() { // This is JS
    const firstName = "Chung-Ha"
    const lastName = "Kim"
    const date = new Date()
    const hours = date.getHours()
    let timeOfDay    
    const styles = { // using a variable for inline styles
        color: "Red", 
        backgroundColor: "Gray",
        fontSize: "40px" // Since this is JS values must be strings
    }
    
    if (hours < 12) {
        timeOfDay = "morning"
        styles.color = "Yellow"   // Can edit the value of the inline styles on JS
    }
    else if (hours >= 12 && hours < 17) {
        timeOfDay = "afternoon"    
        styles.color = "Orange"      
    } else {
        timeOfDay = "night"        
        styles.color = "Blue"  
    }

    return ( //JSX 
        <h1 style= {styles}>Good {` ${timeOfDay} ${lastName} ${firstName} ` } </h1> // JS code grapped on {} inside JSX
    //  <h1 style= {{color: "Blue", backgroundColor: "Gray"}}>Good {` ${timeOfDay} ${lastName} ${firstName} ` } </h1> // Inline styles

    )
    
}

ReactDOM.render(<App/>,document.getElementById('root'))

