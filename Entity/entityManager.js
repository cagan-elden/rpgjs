import uniqueKeyGenerator from "../adapters/uniqueKeyGenerator";
import { Entity } from "./entity";

export class EntityManager {
    constructor (scene) {
        this.entityMap = new Map();
    }

    // spawns entities
    spawnEntity(posX, posY, classArr) {
        const id     = uniqueKeyGenerator.generateUniqueKey();
        const entity = new Entity(id, classArr, posX, posY);

        this.entityMap.set(id, entity);

        return entity;
    }

    // destroys the entity
    destroyEntity(id) {
        const entity = this.entityMap.get(id);

        if (!entity) { return false; }

        entity.destroy();
        this.entityMap.delete(id);

        return true;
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