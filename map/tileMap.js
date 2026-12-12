import { Tile } from "./Tile";

export class TileMap {
    constructor (tileSize) {
        this.tileSize = tileSize;

        this.tileMap = new Map();
    }

    // I will run the detectTileCollision for each tile, idk where to define it tho rn
    setTile(x, y, type, collisionFlag=false) {
        const tile = new Tile(x, y, type, collisionFlag);
        
        this.tileMap.set(`${x}x${y}`, tile);
    }

    getTile(x, y) {
        return this.tileMap.get(`${x}x${y}`) ?? null;
    }
}