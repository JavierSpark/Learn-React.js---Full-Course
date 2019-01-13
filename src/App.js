import React from "react"
import Footer from "../src/Footer"
import MainContent from "../src/MainContent"
import ClassComponentHeader from "./Class-Component-Header"

function App() {
    return (
        <div>
            <ClassComponentHeader />
            <MainContent />
            <Footer/> {/*This is a component */}
        </div>
    )    
}


export default App