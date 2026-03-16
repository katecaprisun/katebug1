function setup() {
  // creates a canvas 600 pixels wide
  // and 400 pixels high.
  createCanvas(600, 400);
}

function draw() {
  // background
  background(245, 174, 207);
  // sun in top-right corner
  fill ("blue"); //blue
  stroke ("white"); // white outline
  strokeWeight(20); // large outline
  circle(550, 50, 100);
  // grass on bottom half
  stroke(0);//black outline

  strokeWeight(1);//outline thickness

  fill("green");

 rect(0, 200, 600, 200);
  //emojis
  textSize(150)
  text("🌸", 100, 250) //flower
  text("🐞", mouseX, mouseY) //ladybug 
  text ("hey", 20,100) //name
}