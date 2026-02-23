import React, { useState } from "react";
import './Keyboard.css';

function Keyboard({ setcurrentMassage, currentStyle ,currentMassage}) {
    const keyBoards = {
        uppercaseLetters: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " "],
        lowercaseLetters: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", " "],
        specialCharacters: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+", "[", "]", "{", "}", ";", ":", "'", '"', ",", "<", ".", ">", "/", "?", "\\", "|", "~", "`", " "],
        hebrewLetters: ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ", "ק", "ר", "ש", "ת", " "],
        digits: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ""],
        emojis: ["😀", "😂", "😍", "🥰", "😎", "🤔", "😢", "😡", "👍", "👏", "🎉", "❤️", "💔", "🌟", "🔥", "🍕", "🍔", "🍎", "⚽", "🏀", " "],
    }

    const [currentType, setCurrentType] = useState(keyBoards.lowercaseLetters);
    const rows = [];
    for (let i = 0; i < currentType.length; i += 10) {
        rows.push(currentType.slice(i, i + 10));
    }

    return (
        <div className="keyboard-container">
            <div className="keyboard-row">
                {Object.keys(keyBoards).map(k => (
                    <button key={k} className="key-btn" onClick={() => setCurrentType(keyBoards[k])}>
                        {k}
                    </button>
                ))}
            </div>
            
            {rows.map((row, rowIndex) => (
                <div key={rowIndex} className="keyboard-row">
                    {row.map((char, index) => (
                        <button
                            key={`${char}-${index}`}
                            className={`key-btn ${char === " " ? "space-btn" : ""}`}
                            onClick={() => setcurrentMassage({ char, style: currentStyle })}
                        >
                            {char === " " ? "Space" : char}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
}
export default Keyboard;

