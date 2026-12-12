export class Collision {
    constructor (tile) {
        this.tile = tile;
    }

    // set collision only sets the transparent parts as collision for now
    setCollision(tileX, tileY) {
        const startX = tileX * this.tileSize;
        const startY = tileY * this.tileSize;

        const width = Math.min(this.tileSize, this.canvas.width - startX);
        const height = Math.min(this.tileSize, this.canvas.height - startY);

        const pixelData = this.context.getImageData(startX, startY, width, height).data;

        let transparentCount = 0;

        for (let i = 3; i < pixelData.length; i += 4) {
            if (pixelData[i] === 0) {
                transparentCount++;
            }
        }

        return transparentCount >= (width * height / 2);
    }
}