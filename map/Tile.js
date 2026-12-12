// I created this class just to hold tile data
// So you can say that these are just hashmap items of tileMap
export class Tile {
    constructor (x, y, type, collision) {
        this.x         = x;
        this.y         = y;

        this.type      = type;
        this.collision = collision;
    }
}