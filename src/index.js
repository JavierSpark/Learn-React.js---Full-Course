import React from "react"
import ReactDOM from "react-dom"

function MyApp() {
    return ( //JSX
    <div>
        <ul> Let's make a cake
            <li>Milk</li>
            <li>Flour</li>
            <li>Eggs</li>
        </ul>
    </div>
    )
}

ReactDOM.render(<MyApp/>,document.getElementById('root'))