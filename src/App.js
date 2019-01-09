import React from "react"
import Footer from "../src/Footer"
import Header from "../src/Header"
import MainContent from "../src/MainContent"

function App() {
    return (
        <div>
            <Header />
            <MainContent />
            <Footer/> {/*This is a component */}
        </div>
    )    
}


export default App