const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;
const Body = Matter.Body;

var engine, world;
var ground, paper, box1, box2, box3;

function setup() {
  createCanvas(800, 700);
  engine = Engine.create();
  world = engine.world;

  ground = Bodies.rectangle(400, 690, 800, 20, {isStatic: true});
  World.add(world, ground);

  paper = new Paper(200, 600, 20);
  box1 = new Dustbin(600, 670, 150, 20);
  box2 = new Dustbin(530, 630, 20, 100);
  box3 = new Dustbin(670, 630, 20, 100);
}

function draw() {
  background(173, 234, 250);
  Engine.update(engine);

  rectMode(CENTER);
  fill(120, 80, 40);
  rect(ground.position.x, ground.position.y, 800, 20);

  box1.display();
  box2.display();
  box3.display();
  paper.display();
}

function keyPressed() {
  if (keyCode === UP_ARROW) {
    Body.applyForce(paper.body, paper.body.position, {x: paper.body.mass * 0.028, y: -paper.body.mass * 0.048});
  }
}
