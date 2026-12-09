/*

Name: Winnie Tsao
Title: Cosmic Distortion

Instructions:
Move the mouse to push particles away.
Hold the mouse button to attract particles.
Press SPACE to randomly change colors.
Press 1 for circles.
Press 2 for squares.
Press 3 for diamonds.

*/

// PARTICLE SETTINGS
let spacing = 25;
let particleSize = 5;
let forceRadius = 150;

// PARTICLE SHAPE
let shape = 1;

// PARTICLE COLOR
let r = 70;
let g = 190;
let b = 255;

// WAVE MOVEMENT
let wave = 0;


function setup()
{
    createCanvas(1000, 600);
    rectMode(CENTER);
}


function draw()
{
    background(5, 8, 20);
    noStroke();

    // Wave movement
    wave += 0.03;

    // Create a grid of particles
    for (let x = 25; x < width; x += spacing)
    {
        for (let y = 25; y < height; y += spacing)
        {
            // Particle position
            let particleX = x;
            let particleY = y;

            // Distance between mouse and particle
            let distance = dist(x, y, mouseX, mouseY);

            // Direction of the force
            let angle = atan2(y - mouseY, x - mouseX);

            // Particle size and brightness
            let size = particleSize;
            let brightness = 0;

            // Force applied to nearby particles
            if (distance < forceRadius)
            {
                let force = (forceRadius - distance) * 0.4;

                // Attract particles when mouse is pressed
                if (mouseIsPressed)
                {
                    particleX -= cos(angle) * force;
                    particleY -= sin(angle) * force;
                }

                // push particles away when mouse is not pressed
                else
                {
                    particleX += cos(angle) * force;
                    particleY += sin(angle) * force;
                }

                // Nearby particles get bigger
                size += (forceRadius - distance) * 0.04;

                // Nearby particles get brighter
                brightness = (forceRadius - distance) * 0.8;
            }

            // Wave movement for particles
            particleY += sin(x * 0.025 + y * 0.02 + wave) * 4;

            // Particle color
            fill(r + brightness, g + brightness, b + brightness);

            // Draw circles
            if (shape === 1)
            {
                ellipse(particleX, particleY, size, size);
            }

            // Draw squares
            else if (shape === 2)
            {
                rect(particleX, particleY, size, size);
            }

            // Draw diamonds
            else if (shape === 3)
            {
                quad(
                    particleX, particleY - size / 2,
                    particleX + size / 2, particleY,
                    particleX, particleY + size / 2,
                    particleX - size / 2, particleY
                );
            }
        }
    }
}


// KEYBOARD CONTROLS
function keyPressed()
{
    // Randomly change particle colors
    if (key === " ")
    {
        r = random(50, 255);
        g = random(50, 255);
        b = random(50, 255);
    }

    // Circle
    else if (key === "1")
    {
        shape = 1;
    }

    // Square
    else if (key === "2")
    {
        shape = 2;
    }

    // Diamond
    else if (key === "3")
    {
        shape = 3;
    }
}