// Lazy load Monaco Editor
setTimeout(() => {
    require.config({ paths: { vs: 'https://unpkg.com/monaco-editor@latest/min/vs' }});
    require(['vs/editor/editor.main'], function () {
        window.editor = monaco.editor.create(document.getElementById('editor'), {
            value: "print('Hello, Perico!')",
            language: "python",
            theme: "vs-dark",
            minimap: { enabled: false }
        });
    });
}, 300);

// Cursor Glow Effect (follow mouse)
const cursorGlow = document.getElementById("cursorGlow");
document.addEventListener("mousemove", (e) => {
    cursorGlow.style.top = `${e.clientY}px`;
    cursorGlow.style.left = `${e.clientX}px`;
});

// Tools menu toggle
const toolsBtn = document.getElementById("toolsBtn");
const toolsMenu = document.getElementById("toolsMenu");

toolsBtn.addEventListener("click", () => {
    if (toolsMenu.style.display === "none" || toolsMenu.style.display === "") {
        toolsMenu.style.display = "block";
    } else {
        toolsMenu.style.display = "none";
    }
});


// Close tools menu on click outside
document.addEventListener("click", (e) => {
    if (!toolsBtn.contains(e.target) && !toolsMenu.contains(e.target)) {
        toolsMenu.style.display = "none";
    }
});

// Language switcher
const flagEn = document.getElementById("flag-en");
const flagTr = document.getElementById("flag-tr");

function setLang(lang) {
    const translations = {
        en: {
            title: "Online Python Tool",
            subtitle: "Write and execute Python code instantly.",
            run: "Run Code",
            output: "Output"
        },
        tr: {
            title: "Online Python Aracı",
            subtitle: "Python kodunuzu anında yazın ve çalıştırın.",
            run: "Kodu Çalıştır",
            output: "Çıktı"
        }
    };

    document.getElementById("titleText").textContent = translations[lang].title;
    document.getElementById("subtitleText").textContent = translations[lang].subtitle;
    document.getElementById("runBtn").textContent = translations[lang].run;
    document.getElementById("outputTitle").textContent = translations[lang].output;

    // Update active flag styling
    if (lang === "en") {
        flagEn.classList.add("active");
        flagTr.classList.remove("active");
    } else {
        flagTr.classList.add("active");
        flagEn.classList.remove("active");
    }
}

// Initial language set to English
setLang("en");

// Flag click handlers
flagEn.addEventListener("click", () => setLang("en"));
flagTr.addEventListener("click", () => setLang("tr"));
flagEn.addEventListener("keydown", (e) => { if(e.key === 'Enter' || e.key === ' ') setLang("en"); });
flagTr.addEventListener("keydown", (e) => { if(e.key === 'Enter' || e.key === ' ') setLang("tr"); });

// Run button click event to get code from editor and display output (dummy)
document.getElementById("runBtn").addEventListener("click", () => {
    if (!window.editor) {
        alert("Editor is still loading, please wait...");
        return;
    }
    const code = window.editor.getValue();
    // Here you can send `code` to your backend for execution.
    // For demo, just print it as output.
    document.getElementById("output").textContent = "Running code:\n\n" + code;
});
