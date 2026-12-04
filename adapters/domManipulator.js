// a DOM manipulator class for manipulating HTML elements
export class domManipulator {
    constructor (domObject) {
        if (typeof document === 'undefined') { return; } // SSR safety check

        this.domObject = domObject;
    }

    // sets object position
    setPosition (posX='0px', posY='0px') {
        this.domObject.style.transform = `translate3d(${posX}, ${posY}, 0)`;
    }

    // sets object sprite
    setSprite (imgUrl, posX='0px', posY='0px', height='32px', width='32px') {
        this.domObject.style.backgroundImage    = `url(${ imgUrl })`;
        this.domObject.style.backgroundPosition = `${ posX } ${ posY }`;
        this.domObject.style.backgroundRepeat   = 'no-repeat';

        // assigns height & width for background images
        this.domObject.style.height = height;
        this.domObject.style.width  = width;
    }


    // creates child objects for parent object
    createChild (tag='div', id='', classArr=[]) {
        const childElement = document.createElement(tag);

        // class & id handling
        if (id) { childElement.id = id; }
        if (classArr.length) { childElement.classList.add(...classArr); }

        this.domObject.appendChild(childElement);

        return childElement;
    }

    // removes child objects
    removeChild (child) {
        if (child && child.parentNode === this.domObject) {
            this.domObject.removeChild(child);
        }
    }


    // clears the object HTML
    clearObject () {
        this.domObject.replaceChildren();
    }
}