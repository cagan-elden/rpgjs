import { domManipulator } from "../adapters/domManipulator";

export class Scene {
    constructor(sceneId, bgImg, gridSize) {
        this.sceneId = sceneId;

        // visual attributes
        this.bgImg = bgImg;

        // this means how many pixels does a grid take, for instance 32x32
        this.gridSize = gridSize;

        // stores grids & if they have collision or not
        this.gridCoordinates = new Map();

        // dom manipulator
        this.manipulator = null;
    }

    // initializes the scene
    init(domObject, width, height) {
        this.manipulator = new domManipulator(domObject);

        this.canvas = this.manipulator.createChild('canvas');

        this.canvas.width  = width;
        this.canvas.height = height;

        this.context = this.canvas.getContext('2d');

        this.rendBackground();
    }

    // finds collision by transparency
    findCollision() {
        let pixel = null;

        let transparencyCount = 0;
        let gridInfo = {};

        let gridCount = 0;

        for (let ptrY=gridCount * (this.gridSize+1); ptrY < gridCount * this.gridSize + gridSize; ptrY++) {
            for (let ptrX=0 * (this.gridSize+1); ptrX < gridCount * this.gridSize + gridSize; ptrX++) {
                pixel = this.context.getImageData(ptrX, ptrY, 1, 1);
                alpha = pixel.data[3] / 255;

                if (alpha === 0) { transparencyCount++; }

                if (ptrX === this.gridSize - 1 && ptrY === this.gridSize - 1) {
                    // I made it to decide if a grid shall have collision or not if it more than half of it is transparent or not
                    if (transparencyCount >= (this.gridSize * this.gridSize) / 2) { gridInfo = {'x': ptrX, 'y': ptrY, 'collision': true} }
                    else { gridInfo = {'x': ptrX, 'y': ptrY, 'collision': false} }

                    this.gridCoordinates.set(`${ptrX}x${ptrY}`, gridInfo);

                    transparencyCount = 0;
                    gridCount++;
                }
            }
        }
    }
}