import { domManipulator } from "../adapters/domManipulator";

export class Entity {
    constructor (id, classArr, posX, posY) {
        this.id       = id;
        this.classArr = classArr;

        // dom handling
        this.manipulator = null;

        // coordinates
        this.posX = posX;
        this.posY = posY;
    }

    // creates new entities
    spawn(parentElement) {
        let entityElement = parentElement.createChild('div', this.id, this.classArr);
        this.manipulator = new domManipulator(entityElement);
    }

    // sets sprites
    setSprite(imgUrl, posX='0px', posY='0px', height='32px', width='32px') {
        this.manipulator.setSprite(imgUrl, posX, posY, height, width);
    }

    // sets entity position
    setPosition(posX, posY) {
        this.posX = posX;
        this.posY = posY;

        if (this.manipulator) {
            this.manipulator.setPosition(this.posX, this.posY);
        }
    }

    // destroys the entity object
    destroy() {
        if (this.manipulator && this.manipulator.domObject) {
            this.manipulator.domObject.remove();
        }

        this.manipulator = null;
    }
}