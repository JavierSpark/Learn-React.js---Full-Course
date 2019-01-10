import React from "react"
import "../src/style.css"

function SchoolProducts(props) {
    return (
        <div className= "todo-list">
        <h2>{props.product.name}</h2>
        <h3>{props.product.price.toLocaleString("en-US", { style: "currency", currency: "USD" })} - {props.product.description}</h3>
        </div>    
    )
}

export default SchoolProducts