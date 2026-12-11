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

    /*
        This function detects collision by transparency.

        grid >= 50% transparent -> sets collisionFlag=true
        grid <  50% transparent -> sets collisionFlag=false

        I may add parameters in the future for detection by RGB values
    */
    detectCollision() {
        let collisionFlag = false;

        // pixel info
        let pixel = null;
        let alpha;

        // grid variables
        let gridLimX, gridLimY;
        let gridStartX, gridStartY;

        let gridTransparentCount;
        let gridInfo = {};

        let gridNumY = this.canvas.height / this.gridSize;
        let gridNumX = this.canvas.width / this.gridSize;

        // scaling through the grids
        for (let ptrGridY=0; ptrGridY < gridNumY; ptrGridY++) {
            for (let ptrGridX=0; ptrGridX < gridNumX; ptrGridX++) {

                gridTransparentCount = 0;

                // grid start & limit calculations
                gridStartX = ptrGridX * this.gridSize;
                gridStartY = ptrGridY * this.gridSize;

                gridLimX = (ptrGridX+1) * this.gridSize;
                gridLimY = (ptrGridY+1) * this.gridSize;

                // scaling through pixels located in grids
                for (let ptrY = gridStartY; ptrY < gridLimY; ptrY++) {
                    for (let ptrX = gridStartX; ptrX < gridLimX; ptrX++) {
                        pixel = this.context.getImageData(ptrX, ptrY, 1, 1);
                        alpha = pixel.data[3] / 255;

                        if (alpha === 0) { gridTransparentCount++; }
                    }
                }

                // inserting grid data
                collisionFlag = (gridTransparentCount >= ((this.gridSize * this.gridSize) / 2));

                gridInfo = {
                    'x': ptrGridX,
                    'y': ptrGridY,
                    'collision': collisionFlag
                };

                this.gridCoordinates.set(`${ptrGridX}x${ptrGridY}`, gridInfo);
            }
        }
    }
}