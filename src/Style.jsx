import React, { useState } from "react";
import './Style.css';
function Style({ setCurrentStyle, currentStyle }) {
    const textFormatting = {
        "fontFamily": ["fontFamily", "italic", "Arial", "Courier New", "Verdana", "Georgia", "Garamond", "Comic Sans MS"],
        "fontSize": ["fontSize", "8px", "10px", "12px", "14px", "16px", "18px", "20px", "24px", "28px", "32px", "36px", "40px"],
        "color": ["color", "black", "red", "blue", "green", "yellow", "purple", "orange", "pink", "brown", "gray"]
    }

    const [currentSpareButtons, setCurrentSpareButtons] = useState(null);
    
    function createSpareButtons() {
        return Object.keys(textFormatting).map(element => {
            return (
                <div key={element} className="style-control">
                    <label className="style-label">{element}</label>
                    <button className="style-select" id={`button${element}`} onClick={() => {
                        setCurrentSpareButtons(textFormatting[element]);
                    }}>{element}</button>
                </div>
            )
        })
    }

    function handler(elements) {
        if (!elements)
            return;
        return (
            <div className="style-control">
                <label className="style-label">{elements[0]}</label>
                <select className="style-select" onChange={(e) => changeTo(elements[0], e.target.value)}>
                    {elements.filter((element, index) => index !== 0).map(element => (
                        <option key={element} value={element}>{element}</option>
                    ))}
                </select>
            </div>
        );
    }

    function changeTo(typeOfElement, element) {
        setCurrentStyle(prevStyle => ({ ...prevStyle, [typeOfElement]: element }));
    }

    return (
        <div className="style-container">
            {handler(currentSpareButtons)}
            {createSpareButtons()}
        </div>
    );
}
export default Style;
