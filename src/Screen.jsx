
import './Screen.css';

function Screen({ currentMassage, currentUserEmail, highlight, change, desiredCharacter, setCurrentUserEmail }) {
    const fullText = currentMassage.map(c => c.char).join("");
    let indexToSearch = fullText.indexOf(highlight);
    const searchIndexes = [];
    while (indexToSearch != -1) {
        searchIndexes.push(indexToSearch);
        indexToSearch = fullText.indexOf(highlight, indexToSearch + 1);
    }

    let indexToChange = fullText.indexOf(change);
    const changeIndexes = [];
    while (indexToChange != -1) {
        changeIndexes.push(indexToChange);
        indexToChange = fullText.indexOf(change, indexToChange + 1);
    }

    function save() {
        const fileName = prompt('Enter a file name');
        if (!fileName)
            return;
        const userFiles = JSON.parse(localStorage.getItem(`${currentUserEmail}:files`)) || {};
        userFiles[fileName] = currentMassage;
        localStorage.setItem(`${currentUserEmail}:files`, JSON.stringify(userFiles));
        alert("File saved for user: " + currentUserEmail);
    }



    return (
        <div className="screen-container">
            <div className="screen-text">
                {
                    currentMassage.map((c, i) => {
                        let style = { ...c.style };
                        if (searchIndexes.includes(i) && highlight) {
                            style = { ...style, backgroundColor: "yellow" };
                        }
                        if (changeIndexes.includes(i) && change) {
                            c.char = desiredCharacter;
                        }
                        return (<span key={i} style={style}>
                            {c.char}
                        </span>)
                    })
                }
            </div>
            <div className="screen-buttons">
                <button className="screen-btn save-btn" onClick={save}>Save File</button>
                <button className="screen-btn logout-btn" onClick={() => setCurrentUserEmail(null)}>Logout</button>
            </div>
        </div>
    );
}

export default Screen;

