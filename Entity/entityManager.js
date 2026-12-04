import { domManipulator } from "../adapters/domManipulator";
import uniqueKeyGenerator from "../adapters/uniqueKeyGenerator";
import { Entity } from "./entity";

export class EntityManager {
    constructor (scene) {
        this.entityMap = new Map();
    }

    // spawns entities
    spawnEntity(posX, posY) {
        const id     = uniqueKeyGenerator.generateUniqueKey();
        const entity = new Entity(id, this.classArr, posX, posY);

        this.entityMap.set(id, entity);

        return entity;
    }

    // returns entity by id's
    fetchEntity(id) {
        const entity = this.entityMap.get(id) ?? null;

        return entity;
    }

    // returns all entities
    fetchAllEntity() {
        return this.entityMap;
    }
}