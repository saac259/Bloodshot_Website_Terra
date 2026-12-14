const cssUrl = new URL("./style.css", import.meta.url).href;

class ToggleSwitch extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "${cssUrl}">
            <button class = "switch-button" id = "theme-switch">
                Switch to Dark Mode
            </button>
        `
    }

    connectedCallback() {
        this.lightSwitch = this.shadowRoot.getElementById("theme-switch")

        if(localStorage.getItem("darkmode") === "active") {
            this.lightSwitch.textContent = "Switch to Light Mode"
            this.enableDarkmode()
        }

        this.lightSwitch.addEventListener("click", () => {
            const darkmode = localStorage.getItem("darkmode")
            if (darkmode !== "active") {
                this.lightSwitch.textContent = "Switch to Light Mode"
                this.enableDarkmode()
            } else {
                this.lightSwitch.textContent = "Switch to Dark Mode"
                this.disableDarkmode()
            }
        })
    }

    enableDarkmode() {
        document.documentElement.classList.add("darkmode")
        localStorage.setItem("darkmode", "active")
    }

    disableDarkmode() {
        document.documentElement.classList.remove("darkmode")
        localStorage.removeItem("darkmode")
    }
 }

customElements.define("toggle-switch", ToggleSwitch)