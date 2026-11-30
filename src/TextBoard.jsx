import { useState } from "react";
import Screen from "./Screen";
import Keyboard from "./Keyboard";
import Style from "./Style";
import AdvancedOptions from "./AdvancedOptions";
import './TextBoard.css';
function TextBoard({ currentStyle, setCurrentStyle,
      currentUserEmail, setCurrentUserEmail,
    messageHistory, setMessageHistory, historyIndex, setHistoryIndex }) {
    const [texts, setTexts] = useState([{ id: 1, content: [], name: 'New File' }]);
    const [activeTextId, setActiveId] = useState(1);
    const [highlight, setLocalHighlight] = useState(null);
    const [change, setLocalChange] = useState(null);
    const [desiredCharacter, setLocalDesiredCharacter] = useState(null);

    const activeText = texts.find(t => t.id === activeTextId);

    function addCharToActive(charObj) {
        setTexts(prev =>
            prev.map(f => f.id === activeTextId
                ? { ...f, content: [...f.content, charObj] }
                : f
            )
        );
    }

    function add() {
        const newId = texts.length ? Math.max(...texts.map(t => t.id)) + 1 : 1;
        setTexts(prev => [...prev, { id: newId, content: [], name: `New File ${newId}` }]);
        setActiveId(newId);
    }

    function close() {
        if (texts.length === 1) {
            alert("Cannot close the last file");
            return;
        }
        const idFileClose = parseInt(prompt("Enter the ID of the file to close:"));
        if (!texts.some(f => f.id == idFileClose)) {
            alert("File does not exist");
            return;
        }
        const remaining = texts.filter(f => f.id !== idFileClose);
        setTexts(remaining);
        if (idFileClose === activeTextId) {
            setActiveId(remaining[0].id);
        }
    }

    function openFile() {
        if (!currentUserEmail) {
            alert("No user logged in");
            return;
        }
        const fileName = prompt('Enter the name of the file to open:');
        if (!fileName) return;

        const userFiles = JSON.parse(localStorage.getItem(`${currentUserEmail}:files`) || '{}');
        if (!userFiles[fileName]) {
            alert("File not found!");
            return;
        }

        const newId = texts.length ? Math.max(...texts.map(t => t.id)) + 1 : 1;
        setTexts(prev => [...prev, { id: newId, content: userFiles[fileName], name: fileName }]);
        setActiveId(newId);
    }

    return (
        <div className="textboard-container">
            <div className="file-tabs">
                {texts.map(t => (
                    <button
                        key={t.id}
                        className={`file-tab ${t.id === activeTextId ? 'active' : ''}`}
                        onClick={() => setActiveId(t.id)}
                    >
                        {t.name || `File ${t.id}`}
                    </button>
                ))}
            </div>

            <div className="file-controls">
                <button className="control-btn" onClick={add}>Add New File</button>
                <button className="control-btn" onClick={close}>Close File</button>
                <button className="control-btn" onClick={openFile}>Open File</button>
            </div>

            <div className="files-display">
                {texts.map(t => (
                    <div
                        key={t.id}
                        className={`file-window ${t.id === activeTextId ? 'active' : ''}`}
                        onClick={() => setActiveId(t.id)}
                    >
                        <h4 className="file-title">{t.name || `File ${t.id}`}</h4>
                        <Screen
                            currentMassage={t.content}
                            highlight={highlight}
                            change={change}
                            desiredCharacter={desiredCharacter}
                            currentUserEmail={currentUserEmail}
                            setCurrentUserEmail={setCurrentUserEmail}
                        />
                    </div>
                ))}
            </div>
            <Style setCurrentStyle={setCurrentStyle} currentStyle={currentStyle} />

            <Keyboard
                setcurrentMassage={addCharToActive}
                currentStyle={currentStyle}
                currentMassage={activeText ? activeText.content : []}
            />
            <AdvancedOptions
                setcurrentMassage={(newContent) => {
                    if (Array.isArray(newContent)) {
                        setTexts(prev => prev.map(f => f.id === activeTextId ? { ...f, content: newContent } : f));
                    }
                }}
                currentMassage={activeText ? activeText.content : []}
                setHighlight={setLocalHighlight}
                setChange={setLocalChange}
                setDesiredCharacter={setLocalDesiredCharacter}
                currentStyle={currentStyle}
                messageHistory={messageHistory}
                setMessageHistory={setMessageHistory}
                historyIndex={historyIndex}
                setHistoryIndex={setHistoryIndex} />
        </div>
    );
}

export default TextBoard;

