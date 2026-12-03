import { domManipulator } from './tools/domManipulator.js';

export class Entity {
    constructor (id, classArr) {
        this.id       = id;
        this.classArr = classArr;
    }

    // creates new entities
    spawn(parentObject) {
        let entityObject = parentObject.createChild('div', this.id, this.classArr);

        return entityObject;
    }
}