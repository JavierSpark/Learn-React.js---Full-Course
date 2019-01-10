import React from "react"

function ContentCard(props) {
    return (
        <div className="contact-card">
            <img src={props.imgURL}/>
            <h3>{props.name}</h3>
            <p>{props.phone}</p>
            <p>{props.email}</p>
        </div>    
    )
}

export default ContentCard