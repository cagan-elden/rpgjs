import { domManipulator } from "../adapters/domManipulator";

export class Scene {
    constructor(sceneId, bgImg, gridX, gridY) {
        this.sceneId = sceneId;

        // visual attributes
        this.bgImg = bgImg;
        this.gridX = gridX;
        this.gridY = gridY;

        // stores grids & if they have collision or not
        this.coordinateAxis = new Map();

        // dom manipulator
        this.manipulator = null;
    }
}