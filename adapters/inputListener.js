export class inputListener {
    constructor (target = document) {
        this.target = target;
        this.activeKeys = new Set();

        // checks if key is down & inserts in the set
        this.keyDownHandler = (event) => {
            this.activeKeys.add(event.code);
        }
        
        // checks if key is up & removes from the set
        this.keyUpHandler   = (event) => {
            this.activeKeys.delete(event.code);
        }

        this.target.addEventListener('keydown', this.keyDownHandler);
        this.target.addEventListener('keyup', this.keyUpHandler);
    }

    // checks if is key down
    isKeyDown(key) {
        return this.activeKeys.has(key);
    }

    // destroys the object
    destroy() {
        this.target.removeEventListener('keydown', this.keyDownHandler);
        this.target.removeEventListener('keyup', this.keyUpHandler);
        this.activeKeys.clear();
    }
}