import React, { useState } from "react";
import Login from './Login'
import TextBoard from "./TextBoard";



const App = () => {
    const [highlight, setHighlight] = useState(null);
    const [change, setChange] = useState(null);
    const [desiredCharacter, setDesiredCharacter] = useState(null);
    const [currentUserEmail, setCurrentUserEmail] = useState(null);
    const [currentMassage, setcurrentMassage] = useState([]);
    const [messageHistory, setMessageHistory] = useState([[]]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const [currentStyle, setCurrentStyle] = useState({
        fontFamily: "Arial",
        fontSize: "16px",
        color: "blue"
    });


    if (!currentUserEmail) {
        return <Login setCurrentUserEmail={setCurrentUserEmail} />;
    }

    return (
        <TextBoard 
        currentStyle={currentStyle}
        setCurrentStyle={setCurrentStyle}
        currentUserEmail={currentUserEmail}
        setCurrentUserEmail={setCurrentUserEmail}
        messageHistory={messageHistory}
        setMessageHistory={setMessageHistory}
        historyIndex={historyIndex}
        setHistoryIndex={setHistoryIndex}
        />
    )
}

export default App;
