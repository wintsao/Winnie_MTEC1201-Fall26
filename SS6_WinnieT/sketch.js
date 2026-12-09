/*

Name: Winnie Tsao
Title: Star Path

Instructions:
Move mouse to create colorful particle trails.
Hold mouse to create bigger particles.

*/

// PARTICLE ARRAYS
let particleX = [];
let particleY = [];
let particleSpeedX = [];
let particleSpeedY = [];
let particleSize = [];
let particleLife = [];
let particleColor = [];

// COLOR
let color = 0;

// PARTICLE SPEED AND FADE
let particlesPerFrame = 4;
let fadeSpeed = 3;


function setup()
{
    createCanvas(1000, 600);

    colorMode(HSB, 360, 100, 100, 255);
    noStroke();
}


function draw()
{
    background(235, 70, 8);

    // Gradually change colors
    color += 2;

    if (color >= 360)
    {
        color = 0;
    }

    // Create particles when the mouse is inside the canvas
    if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height)
    {
        for (let i = 0; i < particlesPerFrame; i++)
        {
            // Particle position
            particleX.push(mouseX);
            particleY.push(mouseY);

            // Random movement
            particleSpeedX.push(random(-1, 1));
            particleSpeedY.push(random(-1, 1));

            // Bigger particles when mouse is pressed
            if (mouseIsPressed)
            {
                particleSize.push(random(8, 14));
            }
            else
            {
                particleSize.push(random(3, 7));
            }

            // Particle life and color
            particleLife.push(255);
            particleColor.push(color);
        }
    }

    // Draw particles
    for (let i = particleX.length - 1; i >= 0; i--)
    {
        // Move particles
        particleX[i] += particleSpeedX[i];
        particleY[i] += particleSpeedY[i];

        // Gradually fade particles
        particleLife[i] -= fadeSpeed;

        // Gradually shrink particles
        let size = particleSize[i] * particleLife[i] / 255;

        // Remove particles that have faded away
        if (particleLife[i] <= 0)
        {
            particleX.splice(i, 1);
            particleY.splice(i, 1);
            particleSpeedX.splice(i, 1);
            particleSpeedY.splice(i, 1);
            particleSize.splice(i, 1);
            particleLife.splice(i, 1);
            particleColor.splice(i, 1);
        }
        else
        {
            // Outer glow
            fill(particleColor[i], 80, 100, particleLife[i] * 0.1);

            ellipse(
                particleX[i],
                particleY[i],
                size * 4,
                size * 4
            );

            // Inner glow
            fill(particleColor[i], 80, 100, particleLife[i] * 0.3);

            ellipse(
                particleX[i],
                particleY[i],
                size * 2,
                size * 2
            );

            // Main particle
            fill(particleColor[i], 60, 100, particleLife[i]);

            ellipse(
                particleX[i],
                particleY[i],
                size,
                size
            );
        }
    }
}