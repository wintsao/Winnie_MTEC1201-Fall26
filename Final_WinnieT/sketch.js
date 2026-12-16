/*

Name: Winnie Tsao
Title: Immersion

I really like immersive experiences and would love to work in this field as a media server operator or projection mapping
person, so I thought it would be fun to create something similar myself. All three scenes are inspired by 3D type videos
I have seen on Youtube, and other media platforms. Hopefully I did make you feel like you are getting pushed away or 
sucked into the screen. 

Instructions:
Move the mouse to move the center.
Hold the mouse to increase speed.
Press 1 for Eye of the Storm.
Press 2 for Hyperspace.
Press 3 for Infinity Tunnel.
Press C to contrast.
Press Space to lock and unlock the center of the visual in the mouse position.
Press H to return to the title interface.

*/

// SCENE VARIABLE
let scene = 0;

// STORM VARIABLES
let winds = [];
let windCount = 1500;

// CENTER VARIABLES
let centerX;
let centerY;

// SPEED VARIABLES
let speed = 1;
let audioSpeed = 1;

// INTENSITY VARIABLE
let intensity = 75;

// CONTRAST VARIABLE
let contrast = false; //blackout changed to contrast

// LOCK CENTER VARIABLE
let centerLocked = false; //Added

// HYPERSPACE VARIABLES
let stars = [];
let starCount = 450;

// TUNNEL VARIABLES
let tunnels = [];
let tunnelCount = 35;

// FONT
let titleFont;
let bodyFont;

// SOUND
let stormSound;
let hyperspaceSound;
let tunnelSound;

async function setup()
{
    createCanvas(windowWidth, windowHeight);
    colorMode(HSB, 360, 100, 100, 255); // HSB: Hue(color), saturation, brightness. 

    // Load fonts
    titleFont = await loadFont('assets/SpaceGrotesk-Bold.ttf');
    bodyFont = await loadFont('assets/SpaceGrotesk-Regular.ttf');

    // Load sounds
    stormSound = new Audio("assets/storm.mp3");
    hyperspaceSound = new Audio("assets/space.mp3");
    tunnelSound = new Audio("assets/tunnel.mp3");

    // Set sounds to loop
    stormSound.loop = true;
    hyperspaceSound.loop = true;
    tunnelSound.loop = true;

    // Set volume
    stormSound.volume = 0.5;
    hyperspaceSound.volume = 0.5;
    tunnelSound.volume = 0.5;

    resetVisual();
}

// Play sound for current scene
function playSceneSound()
{
    // Pause all sounds
    stormSound.pause();
    hyperspaceSound.pause();
    tunnelSound.pause();

    // Reset sound playback to the beginning
    stormSound.currentTime = 0;
    hyperspaceSound.currentTime = 0;
    tunnelSound.currentTime = 0;

    // Play sound for the current scene
    if (scene == 1)
    {
        stormSound.play();
    }
    else if (scene == 2)
    {
        hyperspaceSound.play();
    }
    else if (scene == 3)
    {
        tunnelSound.play();
    }

}

// Main draw loop updated (removed blackout and added contrast)
function draw()
{
    if (scene == 0)
    {
        drawTitle();
    }
    else
    {
        if (contrast)
        {
            background(0, 0, 100);
        }
        else
        {
            background(0);
        }

        /* from centerX += (mouseX - centerX) * 0.08; centerY += (mouseY - centerY) * 0.08;
        to lock the center of the visual in the mouse position */
        if (!centerLocked)
        {
            centerX += (mouseX - centerX) * 0.08;
            centerY += (mouseY - centerY) * 0.08;
        }

        if (mouseIsPressed)
        {
            speed = 2.5;
            audioSpeed = 4; 
            // Increase audio speed to 4x 
            // (I tried to make it 2.5x but it sounded almost the same as the original speed)
        }
        else
        {
            speed = 1;
            audioSpeed = 1;
        }

        // Adjust audio playback rate based on speed
        stormSound.playbackRate = audioSpeed;
        hyperspaceSound.playbackRate = audioSpeed;
        tunnelSound.playbackRate = audioSpeed;

        if (scene == 1)
        {
            for (let i = 0; i < winds.length; i++)
            {
                winds[i].move();
                winds[i].display();
            }
        }
        else if (scene == 2)
        {
            for (let i = 0; i < stars.length; i++)
            {
                stars[i].move();
                stars[i].display();
            }
        }
        else if (scene == 3)
        {
            for (let i = 0; i < tunnels.length; i++)
            {
                tunnels[i].move();
                tunnels[i].display();
            }
        }
    }
}

// Draw the title interface
function drawTitle()
{
    background(0);

    noStroke();
    textAlign(CENTER, CENTER);

    // Subtitle
    textFont(bodyFont);
    fill(0, 0, 60);
    textSize(16);
    text("INTERACTIVE VISUAL EXPERIENCE", width / 2, 75);

    // Main title
    textFont(titleFont);
    fill(0, 0, 100);
    textSize(70);
    text("IMMERSION", width / 2, 150);

    // Dividing lines
    stroke(0, 0, 40);
    strokeWeight(1);
    line(width / 2 - 140, 195, width / 2 + 140, 195);
    line(width / 2, 250, width / 2, 455);

    noStroke();
    textFont(bodyFont);

    // Keyboard controls
    fill(0, 0, 100);
    textSize(22);
    text("KEYBOARD CONTROLS", width / 4, 255);

    fill(0, 0, 75);
    textSize(20);
    text("1 - Eye of the Storm", width / 4, 300);
    text("2 - Hyperspace", width / 4, 330);
    text("3 - Infinity Tunnel", width / 4, 360);
    text("C - Contrast", width / 4, 390);
    text("SPACE - Lock / Unlock Center", width/4, 420);
    text("H - Return to Instructions", width / 4, 450);

    // Mouse controls
    fill(0, 0, 100);
    textSize(22);
    text("MOUSE CONTROLS", width * 3 / 4, 255);

    fill(0, 0, 75);
    textSize(20);
    text("Move Mouse", width * 3 / 4, 305);

    fill(0, 0, 55);
    textSize(18);
    text("Change Perspective", width * 3 / 4, 335);

    fill(0, 0, 75);
    textSize(20);
    text("Hold Mouse", width * 3 / 4, 390);

    fill(0, 0, 55);
    textSize(18);
    text("Accelerate", width * 3 / 4, 420);

    // Start instruction
    fill(0, 0, 100);
    textSize(24);
    text("PRESS ENTER TO BEGIN", width / 2, 550);
}

// Reset the visual
function resetVisual()
{
    winds = [];
    stars = [];
    tunnels = [];

    centerX = width / 2;
    centerY = height / 2;

    speed = 1;

    audioSpeed = 1;

    stormSound.playbackRate = 1;
    hyperspaceSound.playbackRate = 1;
    tunnelSound.playbackRate = 1;

    intensity = 75;
    contrast = false;
    centerLocked = false;

    for (let i = 0; i < windCount; i++)
    {
        winds.push(new Wind());
    }

    for (let i = 0; i < starCount; i++)
    {
        stars.push(new Star());
    }

    for (let i = 0; i < tunnelCount; i++)
    {
        tunnels.push(new Tunnel(i));
    }

    background(0);
}


// Keyboard controls
function keyPressed()
{
    if (scene == 0)
    {
        if (keyCode == 13) // Enter key
        {
            resetVisual();
            scene = 1;
            playSceneSound();
        }
    }
    else
    {
        if (key == "1" && scene != 1) // Eye of the Storm
        {
            scene = 1;
            playSceneSound();
        }
        else if (key == "2" && scene != 2) // Hyperspace
        {
            scene = 2;
            playSceneSound();
        }
        else if (key == "3" && scene != 3) // Infinity Tunnel
        {
            scene = 3;
            playSceneSound();
        }
        else if (key == "c" || key == "C") // Contrast
        {
            contrast = !contrast;
        }
        else if (key == "h" || key == "H") // Return to title interface
        {
            scene = 0;
            playSceneSound();
        }
        else if (keyCode == 32) // Spacebar to lock/unlock center
        {
            centerLocked = !centerLocked;
        }
    }
}


// Wind class for Eye of the Storm
class Wind
{
    // Initial wind properties
    constructor()
    {
        this.angle = random(TWO_PI); // Random angle. two-pi is 0 to 360 degrees.
        this.radius = random(30, 800); // Random radius (distance) from the center.

        this.rotationSpeed = random(0.015, 0.025); // Random rotation speed.
        this.pullSpeed = random(1.5, 3); // Random pull speed.

        this.size = random(0.5, 2.5); // Random size for the wind.
        this.length = random(40, 150); // Random length for the strokes that make up the wind.

        this.windColor = random(190, 230); // Random color for the wind.
    }

    // Move wind
    move()
    {
        // Rotate around the center
        this.angle += this.rotationSpeed * speed;

        // Move toward the center
        this.radius -= this.pullSpeed * speed;

        // Rotate faster near the center
        if (this.radius < 150)
        {
            this.angle += 0.025 * speed;
        }

        // Return to the outside
        if (this.radius < 25)
        {
            this.reset();
        }
    }

    // Display wind
    display()
    {
        noFill();

        // Simulate depth
        let depth = map(this.radius, 25, 800, 0, 1, true);
        
        // Adjust brightness, opacity, and thickness based on depth
        let bright = map(depth, 0, 1, 65, 100);
        let opacity = map(depth, 0, 1, 60, 150);
        let thickness = map(depth, 0, 1, 0.3, this.size);
        let windLength = this.length * depth;

        // Stroke color for contrast mode
        if (contrast)
        {
            stroke(0, 0, 100 - bright, opacity);
        }
        else
        {
            stroke(0, 0, bright, opacity);
        }

        strokeWeight(thickness);

        beginShape();

        // Draw a curved line to simulate wind
        for (let i = 0; i < 20; i++)
        {
            let angle = this.angle - i * 0.025;
            let radius = this.radius + i * windLength / 20;

            let x = centerX + cos(angle) * radius;
            let y = centerY + sin(angle) * radius;

            vertex(x, y);
        }

        endShape();
    }


    reset()
    {
        this.radius = random(650, 800);
        this.angle = random(TWO_PI);
    }
}

// Star class for Hyperspace
class Star
{
    // Initial star properties
    constructor()
    {
        this.angle = random(TWO_PI);
        this.radius = random(5, 800);
        this.starSpeed = random(0.8, 2.5);
        this.size = random(1, 3);
        this.starColor = random(180, 260);
    }

    // Move star
    move()
    {
        // Accelerate as the star moves outward
        this.radius += (this.radius * 0.015 + this.starSpeed) * speed;

        if (this.radius > 1200)
        {
            this.reset();
        }
    }

    // Display star
    display()
    {
        // Simulate depth
        let depth = map(this.radius, 0, 800, 0, 1, true); //

        // Adjust brightness, opacity, and thickness based on depth
        let bright = map(depth, 0, 1, 60, 100);
        let opacity = map(depth, 0, 1, 80, 255);
        let thickness = map(depth, 0, 1, 0.5, this.size);

        // Stars stretch as they approach the viewer
        let starLength = this.radius * 0.12 * speed;

        // Calculate the start and end points of the star line
        let x1 = centerX + cos(this.angle) * this.radius;
        let y1 = centerY + sin(this.angle) * this.radius;

        let x2 = centerX + cos(this.angle) * (this.radius - starLength);

        let y2 = centerY + sin(this.angle) * (this.radius - starLength);

        // Stroke color for contrast mode
        if (contrast)
        {
            stroke(this.starColor, 40, 100 - bright, opacity);
        }
        else
        {
            stroke(this.starColor, 40, bright, opacity);
        }

        strokeWeight(thickness);

        line(x1, y1, x2, y2);
    }

    // Reset star
    reset()
    {
        this.radius = random(5, 20);
        this.angle = random(TWO_PI);
    }
}

// Tunnel class for Infinity Tunnel
class Tunnel
{
    // Initial tunnel properties
    constructor(index)
    {
        this.radius = 5 * pow(1.18, index);
        this.angle = index * 0.09;
    }

    // Move tunnel
    move()
    {
        // Expand the shape
        this.radius += this.radius * 0.012 * speed;

        // Rotate the shape
        this.angle += 0.004 * speed;

        // Return to the center
        if (this.radius > 1200)
        {
            this.radius = 5;
            this.angle = 0;
        }
    }

    // Display tunnel
    display()
    {
        // Simulate depth
        let depth = map(this.radius, 5, 800, 0, 1, true);

        // Adjust color, brightness, opacity, and thickness based on depth
        let tunnelColor = map(depth, 0, 1, 260, 325);
        let bright = map(depth, 0, 1, 50, 100);
        let opacity = map(depth, 0, 1, 100, 255);
        let thickness = map(depth, 0, 1, 0.5, 4);

        noFill();

        // Stroke color for contrast mode
        if (contrast)
        {
            stroke(tunnelColor, 85, 100 - bright, opacity);
        }
        else
        {
            stroke(tunnelColor, 85, bright, opacity);
        }

        strokeWeight(thickness);

        // Draw a hexagon
        beginShape();

        // Calculate the vertices of the hexagon
        for (let i = 0; i < 6; i++)
        {
            let angle = this.angle + i * TWO_PI / 6;

            let x = centerX + cos(angle) * this.radius;
            let y = centerY + sin(angle) * this.radius;

            vertex(x, y);
        }

        endShape(CLOSE);
    }
}