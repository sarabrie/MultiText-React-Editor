import './AdvancedOptions.css';

function AdvancedOptions({ setcurrentMassage, currentMassage, setHighlight, currentStyle, messageHistory, setMessageHistory, historyIndex, setHistoryIndex }) {
        console.log(currentMassage)

    const advancedButtons = ["delete word", "delete char", "search", "back", "delete text", "change", "apply style"];
    function createButtons() {
        return advancedButtons.map(element => {
            return <button key={element} className="advanced-btn" id={`button${element}`} onClick={() => checkCurrentOption(element)} > {element}  </button >
        })
    }


    function checkCurrentOption(element) {
        switch (element) {
            case "delete word":
                deleteWord();
                break;
            case "delete char":
                deleteChar();
                break;
            case "search":
                search();
                break;
            case "back":
                back();
                break;
            case "delete text":
                deleteText();
                break;
            case "change":
                change();
                break;
            case "apply style":
                applyStyle();
                break;
        }
    }

    function saveToHistory(newMessage) {
        const newHistory = messageHistory.slice(0, historyIndex + 1);
        newHistory.push([...newMessage]);
        setMessageHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    }

    function deleteWord() {
        const fullText = currentMassage.map(c => c.char).join("");
        let lastSpaceIndex = fullText.lastIndexOf(' ');
        const newMessage = lastSpaceIndex === -1 ? [] : currentMassage.slice(0, lastSpaceIndex);
        saveToHistory(newMessage);
        setcurrentMassage(newMessage);
    }


    function deleteChar() {
        const newMessage = currentMassage.slice(0, -1);
        saveToHistory(newMessage);
        setcurrentMassage(newMessage);
    }
    
    function deleteText() {
        saveToHistory([]);
        setcurrentMassage([]);
    }

    function search() {
        const requiredText = prompt('Enter the text that you want to search');
        if (!requiredText) return;
        
        const fullText = currentMassage.map(c => c.char).join("");
        const index = fullText.indexOf(requiredText);
        if (index !== -1) {
            setHighlight(requiredText);
        } else {
            alert('Text not found');
        }
    }

    function change() {
        const replaceableCharacter = prompt('Enter the text that you want to change from');
        if (!replaceableCharacter) return;
        const desiredCharacterInput = prompt('Enter the text that you want to change to');
        if (desiredCharacterInput === null) return;
        
        const fullText = currentMassage.map(c => c.char).join("");
        const newText = fullText.replace(new RegExp(replaceableCharacter, 'g'), desiredCharacterInput);
        
        const newMessage = [];
        for (let i = 0; i < newText.length; i++) {
            const originalIndex = Math.min(i, currentMassage.length - 1);
            const style = currentMassage[originalIndex]?.style || { fontFamily: 'Arial', fontSize: '16px', color: 'black' };
            newMessage.push({ char: newText[i], style });
        }
        saveToHistory(newMessage);
        setcurrentMassage(newMessage);
    }

    function back() {
        if (historyIndex > 0) {
            setHistoryIndex(historyIndex - 1);
            setcurrentMassage(messageHistory[historyIndex - 1]);
        }
    }

    function applyStyle() {
        const newMessage = currentMassage.map(charObj => ({
            ...charObj,
            style: currentStyle
        }));
        saveToHistory(newMessage);
        setcurrentMassage(newMessage);
    }

    return (
        <div className="advanced-options">
            {createButtons()}
        </div>
    );
}

export default AdvancedOptions;