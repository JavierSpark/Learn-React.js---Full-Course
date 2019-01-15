import React from "react"

function MessagesCount(props) {
    return (
        <div>
        {
            props.unreadMessages.length > 0 && // if the first statement is true, returns true(the content)
            <h2>You have {props.unreadMessages.length} unread messages </h2> // if the second statement is false returns false(empty)
        }
        </div>
    )    
}

export default MessagesCount
