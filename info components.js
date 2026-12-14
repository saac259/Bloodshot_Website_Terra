const cssUrl = new URL("./style.css", import.meta.url).href;
const rootPath = (path) => new URL(path, import.meta.url).href;

class InfoBlock extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "${cssUrl}">
            <br>
            <div class = "container">
                <h1> <slot name = "title"> title </slot> </h1>
                <slot name = "image">
                    <img src="images/hidden_in_the_shadows.jpg" alt="placeholder image">
                </slot>
                <p class = "small-text">
                    <slot name = "image_description"> image description </slot>
                </p>
                <p>
                    <slot name = "text"> default text </slot>
                </p>
            </div>
            <br>
        `
    }
}

class InfoPlate extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "${cssUrl}">
            <div class = "div-container">
                <slot name = "image">
                    <img src="images/hidden_in_the_shadows.jpg" alt="placeholder image">
                </slot>
                <div class = "text">
                <h2> <slot name = "heading"> placeholder heading </slot> </h2>
                <p> <slot name = "text"> placeholder text </slot> </p>
                <slot name = "link"> <a href = "/null.html">Null</a> </slot>
                </div>
            </div>
            <br>
        `
    }
}

class NormalBlock extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "${cssUrl}">
            <p class = "block">
                <slot name = "text"> placeholder text </slot>
            </p>
        `        
    }
}
  
class NavBar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "${cssUrl}">
            <div class = "navbar" id = "navbar">
                <div class = "content">
                    <a href = "${rootPath('./index.html')}"> Home Page </a>
                    <a href = "${rootPath('./progression.html')}"> Development </a>
                    <a href = "${rootPath('./inspirations.html')}"> Inspirations </a>
                    <a href = "${rootPath('./game story.html')}"> Story </a>
                    <a href = "${rootPath('./characters.html')}"> Characters </a>
                    <a href = "${rootPath('./bosses.html')}"> Bosses </a>
                    <a href = "${rootPath('./about.html')}"> About me </a>
                    <toggle-switch></toggle-switch>
                </div>
                <navbar-toggle></navbar-toggle>
            </div>
        `
    }

    openAnimation() {
        this.setAttribute("open", "")
    }

    closeAnimation() {
        this.removeAttribute("open")
    }
    
 }

class NavBarToggle extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "${cssUrl}">
            <button class = "navbar-toggle" id = "navbar-toggle">
                Open Navbar
            </button>
        `

        this.toggleSwitch = this.shadowRoot.getElementById("navbar-toggle")
        this.open = false
        
        this.toggleSwitch.addEventListener("click", () => {
            const navBar = this.getRootNode().host

            if (!this.open) {
                this.toggleSwitch.textContent = "Close Navbar"
                navBar.openAnimation()
                this.open = true
            } else {
                this.toggleSwitch.textContent = "Open Navbar"
                navBar.closeAnimation()
                this.open = false
            }
        })
    }
}

customElements.define("navbar-toggle", NavBarToggle)
customElements.define("nav-bar", NavBar)
customElements.define("info-block", InfoBlock)
customElements.define("info-plate", InfoPlate)
customElements.define("normal-block", NormalBlock)