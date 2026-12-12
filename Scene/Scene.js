import { domManipulator } from "../adapters/domManipulator";

export class Scene {
    constructor(sceneId, bgImg, gridSize) {
        this.sceneId = sceneId;
        this.bgImg = bgImg; // visual attributes
        this.gridSize = gridSize; // this means how many pixels does a grid take, for instance 32x32
        this.gridCoordinates = new Map(); // stores grids & if they have collision or not
        this.manipulator = null; // dom manipulator
    }

    // initializes the scene
    init(domContainer, width, height) {
        this.manipulator = new domManipulator(domContainer);

        this.canvas = this.manipulator.createChild('canvas');

        this.canvas.height = height;
        this.canvas.width  = width;

        this.context = this.canvas.getContext('2d');

        // sets the background image to canvas for context
        const initImg = this.setBgImg();

        initImg.onload = () => {
            this.context.drawImage(initImg, 0, 0, width, height);
            this.detectCollision();
        }
    }

    // creates an Image object
    setBgImg() {
        const img = new Image();
        img.src = this.bgImg;

        return img;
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