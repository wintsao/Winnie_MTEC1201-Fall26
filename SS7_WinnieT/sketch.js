/*

Name: Winnie Tsao
Title: Star Flow

Instructions:
Move mouse to guide the flow.
Hold mouse to expand.

*/

// PARTICLE OBJECTS
let particles = [];

// PARTICLE COLOR
let Color = 0;

// PARTICLE SPEED AND FADE
let particlesPerFrame = 7;
let fadeSpeed = 3;


function setup()
{
    createCanvas(1000, 600);
    colorMode(HSB, 360, 100, 100, 255);

    background(235, 70, 8);
    noStroke();
}


function draw()
{
    // Draw a semi-transparent background to create fading effect
    background(235, 70, 8, 60);

    // Gradually change the color of the particles
    Color += 2;

    if (Color >= 360)
    {
        Color = 0;
    }

    // Create new particle objects inside the canvas
    if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height)
    {
        for (let i = 0; i < particlesPerFrame; i++)
        {
            particles.push
            (
                new Particle(mouseX, mouseY, Color)
            );
        }
    }

    // Particle arrays are looped backwards to allow for removal of faded particles
    for (let i = particles.length - 1; i >= 0; i--)
    {
        particles[i].move();
        particles[i].fade();
        particles[i].display();

        // Remove particles that have faded away
        if (particles[i].life <= 0)
        {
            particles.splice(i, 1);
        }
    }
}


// PARTICLE CLASS
class Particle
{
    // Initial properties of each particle
    constructor(x, y, particleColor)
    {
        this.x = x;
        this.y = y;

        this.angle = random(0, TWO_PI);
        this.radius = random(5, 25);

        this.speed = random(0.03, 0.07);
        this.size = random(3, 6);

        this.life = 255;
        this.particleColor = particleColor;
    }


    // 1: Move the particle
    move()
    {
        // Move the particle towards the mouse position
        this.x += (mouseX - this.x) * 0.035;
        this.y += (mouseY - this.y) * 0.035;

        // Rotate the particle around the mouse position
        this.angle += this.speed;

        // Expand the radius of the particle when the mouse is pressed
        if (mouseIsPressed)
        {
            this.radius += 1.8;
        }
        else
        {
            this.radius += 0.7;
        }
    }


    // 2: Gradually fade the particle
    fade()
    {
        this.life -= fadeSpeed;
    }


    // 3: Draw the particle
    display()
    {
        // Calculate the particle position
        let particleX = this.x + cos(this.angle) * this.radius;
        let particleY = this.y + sin(this.angle) * this.radius;

        // Gradually shrink the particle
        let size = this.size * max(0, this.life) / 255;

        // Outer glow
        fill(this.particleColor, 80, 100, this.life * 0.1);
        ellipse(particleX, particleY, size * 4);

        // Inner glow
        fill(this.particleColor, 80, 100, this.life * 0.3);
        ellipse(particleX, particleY, size * 2);

        // Main particle
        fill(this.particleColor, 60, 100, this.life);
        ellipse(particleX, particleY, size);
    }
}