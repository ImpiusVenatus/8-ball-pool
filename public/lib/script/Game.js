"use strict";

var requestAnimationFrame = (function () {
    return  window.requestAnimationFrame ||
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        window.oRequestAnimationFrame ||
        window.msRequestAnimationFrame ||
        function (callback) {
            window.setTimeout(callback, 1000 / 60);
        };
})();

function Game_Singleton() {
    this.size = undefined;
    this.spritesStillLoading = 0;
    this.gameWorld = undefined;
    this.sound = true;
    this.countdownTimer = null;
    this.countdownStartTime = null;

    this.mainMenu = new Menu();
}

Game_Singleton.prototype.start = function (divName, canvasName, x, y) {
    this.size = new Vector2(x,y);
    Canvas2D.initialize(divName, canvasName);
    this.loadAssets();
    this.assetLoadingLoop();
};

Game_Singleton.prototype.initialize = function () {
    this.gameWorld = new GameWorld();
    this.policy = new GamePolicy();
    
    this.initMenus();

    AI.init(this.gameWorld, this.policy);
};

Game_Singleton.prototype.initMenus = function(inGame){

    let labels = generateMainMenuLabels("Classic 8-Ball");

    let buttons = generateMainMenuButtons(inGame);

    this.mainMenu.init
    (
        sprites.mainMenuBackground,
        labels,
        buttons,
        sounds.jazzTune
    );
}

Game_Singleton.prototype.loadSprite = function (imageName) {
    console.log("Loading sprite: " + imageName);
    var image = new Image();
    image.src = imageName;
    this.spritesStillLoading += 1;
    image.onload = function () {
        Game.spritesStillLoading -= 1;
    };
    return image;
};

Game_Singleton.prototype.assetLoadingLoop = function () {
    if (!this.spritesStillLoading > 0)
        requestAnimationFrame(Game.assetLoadingLoop);
    else {
        Game.initialize();
        requestAnimationFrame(this.mainMenu.load.bind(this.mainMenu));
    }
};

Game_Singleton.prototype.handleInput = function(){

    if(Keyboard.down(Keys.escape)){
        GAME_STOPPED = true;
        
        // Clear countdown if it's running
        Game.countdownTimer = null;
        Game.countdownStartTime = null;
        
        Game.initMenus(true);
        requestAnimationFrame(Game.mainMenu.load.bind(this.mainMenu));
    }
}

Game_Singleton.prototype.startNewGame = function(){
    Canvas2D._canvas.style.cursor = "auto";

    Game.gameWorld = new GameWorld();
    Game.policy = new GamePolicy();

    // Start countdown from 5 seconds
    Game.countdownTimer = 5;
    Game.countdownStartTime = Date.now();
    
    // Start the controls screen loop
    Game.controlsScreenLoop();
}

Game_Singleton.prototype.controlsScreenLoop = function(){
    if(Game.countdownTimer === null || Game.countdownTimer <= 0){
        // Countdown finished, start the game
        AI.init(Game.gameWorld, Game.policy);

        if(AI_ON && AI_PLAYER_NUM == 0){
            AI.startSession();
        }
        Game.mainLoop();
        return;
    }
    
    // Calculate remaining time
    var elapsed = (Date.now() - Game.countdownStartTime) / 1000;
    var remaining = Math.ceil(5 - elapsed);
    Game.countdownTimer = remaining > 0 ? remaining : 0;
    
    // Draw controls screen with timer
    Game.drawControlsScreen();
    
    // Continue the loop
    requestAnimationFrame(Game.controlsScreenLoop.bind(Game));
}

Game_Singleton.prototype.drawControlsScreen = function(){
    Canvas2D.clear();
    
    // Draw controls image
    Canvas2D.drawImage(
        sprites.controls, 
        new Vector2(Game.size.x/2,Game.size.y/2), 
        0, 
        1, 
        new Vector2(sprites.controls.width/2,sprites.controls.height/2)
    );
    
    // Draw countdown timer
    if(Game.countdownTimer > 0){
        var timerText = "Game starts in: " + Game.countdownTimer;
        var timerPosition = new Vector2(Game.size.x/2, Game.size.y - 80);
        
        // Draw timer with modern styling - larger and more prominent
        Canvas2D.drawText(
            timerText,
            timerPosition,
            new Vector2(0, 0),
            "#FFFFFF",
            "center",
            "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
            "48px"
        );
    }
}

Game_Singleton.prototype.continueGame = function(){
    Canvas2D._canvas.style.cursor = "auto";

    requestAnimationFrame(Game.mainLoop);
}

Game_Singleton.prototype.mainLoop = function () {
    

    if(DISPLAY && !GAME_STOPPED){
        Game.gameWorld.handleInput(DELTA);
        Game.gameWorld.update(DELTA);
        Canvas2D.clear();
        Game.gameWorld.draw();
        Mouse.reset();
        Game.handleInput();
        requestAnimationFrame(Game.mainLoop);
    }
};

var Game = new Game_Singleton();

