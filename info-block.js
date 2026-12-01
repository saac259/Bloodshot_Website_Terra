//block containing a title, an image, an annotation and a paragraph
class InfoBlock extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode: "open"})
        this.shadowRoot.innerHTML = `
            <link rel = "stylesheet" href = "style.css">
            <style>
                .small-text {
                    font-size: small;
                }
            </style>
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
        `
    }
}

customElements.define("info-block", InfoBlock)
