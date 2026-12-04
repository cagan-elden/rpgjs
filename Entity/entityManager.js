import { domManipulator } from "../adapters/domManipulator";
import uniqueKeyGenerator from "../adapters/uniqueKeyGenerator";
import { Entity } from "./entity";

export class EntityManager {
    constructor (classArr) {
        this.classArr = classArr;
        this.entity   = null;
    }

    // spawns entities
    spawnEntity() {
        const id   = uniqueKeyGenerator.generateUniqueKey();
        let entity = new Entity(id, this.classArr, '0px', '0px');
    }
}