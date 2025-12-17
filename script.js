let parent = document.querySelector(".parent");
let redo = document.querySelector(".redo");
let undo = document.querySelector(".undo");
let reset = document.querySelector(".reset");

const circle = [];
const Delete = [];

parent.addEventListener("click", object);

function object(e) {
  if (e.target.nodeName === "BUTTON") return;

  const obj = {
    id: Date.now(),
    x: e.clientX,
    y: e.clientY,
    bg: randomcolor(),
  };

  console.log(obj);

  circle.push(obj);
  createcircleonwindow();
}

function createcircleonwindow() {
  const lastobject = circle[circle.length - 1];
  const span = document.createElement("span");
  span.classList.add("circles");
  span.style.left = lastobject.x - 7.5 + "px";
  span.style.top = lastobject.y - 7.5 + "px";
  span.style.backgroundColor = lastobject.bg;
  span.id = lastobject.id;
  parent.append(span);
}
function randomcolor() {
  color = "0123456789ABCEDF";
  colorcode = "#";
  for (let i = 0; i < 6; i++) {
    colorcode = colorcode + color[Math.floor(Math.random() * color.length)];
  }
  return colorcode;
}
// console.log(randomcolor());

undo.addEventListener("click", function () {
  let remove = circle.pop();
  let id = document.getElementById(remove.id);
  if (id) {
    id.remove();
  }
  Delete.push(remove);
});
redo.addEventListener("click", () => {
  if (Delete.length > 0) {
    let lastdot = Delete.pop();
    circle.push(lastdot);
    createcircleonwindow();
  }
});
reset.addEventListener("click", () => {
   const circle = [];
  const  Delete = [];
  
   const removeall = document.querySelectorAll(".circles");
   removeall.forEach( e=> e.remove())

});
