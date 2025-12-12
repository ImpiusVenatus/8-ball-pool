function Button(sprite, position, callback, hoverSprite, scale){

    this.sprite = sprite;
    this.hoverSprite = hoverSprite ? hoverSprite : sprite;
    this.position = position;
    this.callback = callback;
    this.scale = typeof scale !== 'undefined' ? scale : 0.75; // Default to 75% size for sleeker look
}

Button.prototype.draw = function(){
    var spriteToDraw = this.mouseInsideBorders() ? this.hoverSprite : this.sprite;
    var hoverScale = this.mouseInsideBorders() ? 1.02 : 1.0; // Slight scale on hover
    var finalScale = this.scale * hoverScale;
    
    // Center the button by using the sprite's center as origin
    var centerOrigin = new Vector2(spriteToDraw.width / 2, spriteToDraw.height / 2);
    
    Canvas2D.drawImage(spriteToDraw, this.position, 0, finalScale, centerOrigin);
    
    if(this.mouseInsideBorders()){
        Canvas2D._canvas.style.cursor = "pointer";
    }
}

Button.prototype.handleInput = function(){

    if(Mouse.left.pressed && this.mouseInsideBorders()){
        this.callback();
    }
}

Button.prototype.mouseInsideBorders = function(){
    
    mousePos = Mouse.position;
    var scaledWidth = (this.sprite.width * this.scale) / 2;
    var scaledHeight = (this.sprite.height * this.scale) / 2;
    var left = this.position.x - scaledWidth;
    var right = this.position.x + scaledWidth;
    var top = this.position.y - scaledHeight;
    var bottom = this.position.y + scaledHeight;

    if(mousePos.x > left 
        &&
        mousePos.x < right
        &&
        mousePos.y > top
        &&
        mousePos.y < bottom
    ){
        return true;
    }

    return false;
}