import React from "react"
import ContentCard from "../src/ContentCard"

function Props() {
    return (
        <div className="contacts">
        <ContentCard 
            name ="Mr. Bearkerson" // This is usually comes from an API not hardcoded
            imgURL = "http://placebear.com/300/200" 
            phone = "(212) 555-1234" 
            email = "mr.bearkerson@bear.com" 
        />
        <ContentCard 
            name ="Fluffypaws" 
            imgURL = "http://placebear.com/400/200"
            phone = "(212) 555-2345" 
            email = "fluff@me.com" 
        />
        <ContentCard 
            name ="Destroyer" 
            imgURL = "http://placebear.com/400/300" 
            phone = "(212) 555-3456" 
            email = "ofworlds@yahoo.com" 
        />
        <ContentCard 
            name ="(212) 555-4567" 
            imgURL = "http://placebear.com/200/100" 
            phone = "(212) 555-1234" 
            email = "thecat@hotmail.com" 
        />
        </div>
    )
}

export default Props