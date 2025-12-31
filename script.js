const canvas = document.getElementById('myCanvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
console.log(`Canvas size set to: ${canvas.width}x${canvas.height}`);
const ctx = canvas.getContext('2d');

// ctx.beginPath();
// ctx.rect(10, 10, 100, 100);
// ctx.stroke();

function animateSquare(rectangle) {
    if (rectangle.framesLeft <= 0){
        rectangle.framesLeft = 300;
        return;
    }
    // Clears canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draws rectangle
    ctx.beginPath();
    ctx.rect(rectangle.x, rectangle.y, rectangle.width, rectangle.height);
    ctx.rect(rectangle.x + rectangle.size, rectangle.y + rectangle.size, rectangle.width, rectangle.height);

    // Top-left to Top-left
    ctx.moveTo(rectangle.x, rectangle.y);
    ctx.lineTo(rectangle.x + rectangle.size, rectangle.y + rectangle.size);

    // Top-right to Top-right
    ctx.moveTo(rectangle.x + rectangle.width, rectangle.y);
    ctx.lineTo(rectangle.x + rectangle.width + rectangle.size, rectangle.y + rectangle.size);
    // Bottom-left to Bottom-left
    ctx.moveTo(rectangle.x, rectangle.y + rectangle.height);
    ctx.lineTo(rectangle.x + rectangle.size, rectangle.y + rectangle.height + rectangle.size);

    // Bottom-right to Bottom-right
    ctx.moveTo(rectangle.x + rectangle.width, rectangle.y + rectangle.height);
    ctx.lineTo(rectangle.x + rectangle.width + rectangle.size, rectangle.y + rectangle.height + rectangle.size);
    ctx.stroke();

    rectangle.x += rectangle.dx;
    // Right wall
    if (rectangle.x + rectangle.width > canvas.width) {
        rectangle.dx = -rectangle.dx; // Reverse direction
    }
    // Left wall
    if (rectangle.x < 0) {
        rectangle.dx = -rectangle.dx; // Reverse direction
    }

    // requestAnimationFrame(animateSquare.bind(null, rectangle));
    rectangle.framesLeft--;
    requestAnimationFrame(animateSquare.bind(null, rectangle));
}



function animatePulse(rect) {
    if (rect.framesLeft <= 0){
        rect.framesLeft = 300;
        return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const centerX = (canvas.width / 2) -100;
    const centerY = (canvas.height / 2) -100;

    const perspective = 400 / rect.z; 
    const drawX = centerX + (rect.x * perspective);
    const drawY = centerY + (rect.y * perspective);
    const drawSize = rect.width * perspective; 
    const offset = rect.depthOffset * perspective; 

    ctx.beginPath();
    ctx.rect(drawX, drawY, drawSize, drawSize);
    ctx.rect(drawX + offset, drawY + offset, drawSize, drawSize);
    
    // Lines
    ctx.moveTo(drawX, drawY);
    ctx.lineTo(drawX + offset, drawY + offset);
    ctx.moveTo(drawX + drawSize, drawY);
    ctx.lineTo(drawX + drawSize + offset, drawY + offset);
    ctx.moveTo(drawX, drawY + drawSize);
    ctx.lineTo(drawX + offset, drawY + drawSize + offset);
    ctx.moveTo(drawX + drawSize, drawY + drawSize);
    ctx.lineTo(drawX + drawSize + offset, drawY + drawSize + offset);
    ctx.stroke();

    // 3. Movement Logic
    if (!rect.movingBack) {
        rect.z -= 2; 
        if (rect.z <= 200) { 
            rect.movingBack = true;
        }
    } else {
        rect.z += 2;
        if (rect.z >= 300) {
            rect.movingBack = false;
        }
    }

    //requestAnimationFrame(() => animatePulse(rect));
    rect.framesLeft--; // Decrease life every frame
    requestAnimationFrame(() => animatePulse(rect));
}

// Initial object state
const myBox = {
    x: 50,   // Positioned slightly left of center
    y: 50,   // Positioned slightly above center
    z: 400,   // Starting distance
    width: 50,
    height: 50,
    depthOffset: 10,
    dx: 5,
    size: 10,
    movingBack: false,
    framesLeft: 300,
    angle: 0
};


animatePulse(myBox);
    
//animateSquare(myBox);