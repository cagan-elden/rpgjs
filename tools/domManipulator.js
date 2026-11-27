// a DOM manipulator class for manipulating HTML elements

export class domManipulator {
    
    // domManipulator must at all times run on SSR for safety reasons
    constructor (root) {
        if (typeof document === 'undefined') { return; }

        this.root = document.querySelector(root);

        if (!root) { throw new Error(`domManipulatorError : element ${ root } not found`); }
    }

    /*
        create new elements

        {
            tag     = 'div',
            id      = '',
            classes = [],
            parent  = this.root
        }
    */
    createElement 
    ({
        tag     = 'div',
        id      = '',
        classes = [],
        parent  = this.root
    })
    
    {
        const element = document.createElement(tag);

        if (id) { element.id = id; }
        if (classes.length) { element.classList.add(...classes); }
        if (parent) { parent.appendChild(element); }

        return element;
    }
}