const density = 'Ñ@#W$9876543210?!abc;:+-=,._      ';
let catto;
const image = document.getElementById('image');
function preload(){
  catto = loadImage('dog2.jpg');
}

function setup() {
  createCanvas(800, 800);
  catto.resize(75,75)
  textFont('Courier');
}

function draw() {
  background(0);
 // image(catto, 0, 0, width, height);
  const w = width / catto.width;
  const h = height / catto.height;
  catto.loadPixels();
  textAlign(CENTER, CENTER);
  for(let i = 0; i < catto.height; i++){
    for(let j = 0; j < catto.width; j++){
      let pixelIndex = (i + j * catto.width) * 4;
      const r = catto.pixels[pixelIndex];
      const g = catto.pixels[pixelIndex+1];
      const b = catto.pixels[pixelIndex+2];

      let avg = (r+g+b)/3;

      noStroke();
      fill(255);
      //square(i*w, j*h, w);
      const len = density.length;
      const charIndex = floor(map(avg, 0, 255, len, 0));
      text(density.charAt(charIndex), i*w+w/2, j*h+h/2);
    }
  }
}
