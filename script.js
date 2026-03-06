document.addEventListener("DOMContentLoaded", () => {
    const inputValue = document.getElementById("user-input");
    if (!inputValue) return;          // nothing to do if the element is missing

    // helper that returns/sets text or value depending on element type
    const getText = () =>
        inputValue.tagName === "INPUT" ? inputValue.value : inputValue.innerText;
    const setText = str => {
        if (inputValue.tagName === "INPUT") inputValue.value = str;
        else inputValue.innerText = str;
    };

    document.querySelectorAll(".numbers").forEach(item => {
        item.addEventListener("click", e => {
            let txt = getText();
            if (txt === "NaN" || txt === "0") txt = "";
            setText(txt + e.target.innerText.trim());
        });
    });

    document.querySelectorAll(".operations").forEach(item => {
        item.addEventListener("click", e => {
            const btn = e.target.innerText.trim();
            const text = getText();
            const lastValue = text.slice(-1);

            if (btn === "=") {
                if (!/[+\-*/]$/.test(text)) {
                    try {
                        setText(eval(text));
                    } catch {
                        setText("Error");
                    }
                }
            } else if (btn === "AC") {
                setText("0");
            } else if (btn === "DEL") {
                setText(text.slice(0, -1) || "0");
            } else {
                if (lastValue !== "" && !isNaN(lastValue)) {
                    setText(text + btn);
                }
            }
        });
    });
});
