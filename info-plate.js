//plate with an image on the left and a title, info and a linked button on the right
class InfoPlate extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "style.css">
            <div class = "container">
                <slot name = "image">
                    <img src="images/hidden_in_the_shadows.jpg" alt="placeholder image">
                </slot>
                <div class = "text">
                <h2> <slot name = "heading"> placeholder heading </slot> </h2>
                <p> <slot name = "text"> placeholder text </slot> </p>
                </div>
            </div>
        `
    }
}

customElements.define("info-plate", InfoPlate)