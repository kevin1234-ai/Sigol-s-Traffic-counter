let count = 0
const maxCapacity = 20;

function enter() {
    if(count < maxCapacity){
        count++;
        updateDisplay();
        update();    }
}

function exit() {
    if(count > 0) {
        count--;
        updateDisplay();
    }
}

function update() {
    document.getElementById(count).innerText = count;

    let light = document.getElementById("light");
    let status = document.getElementById("status");

    if(count < maxCapacity * 0.6) {
        light.className = "green";
        light.innerText = "GREEN";
        status.innerText = "Traffic flowing smoothly";
  }
  else if (count < maxCapacity) {
    light.className = "yellow";
    light.innerText = "YELLOW";
    status.innerText = "Traffic getting heavy";
  }
  else {
    light.className = "red"
    light.innerText = "RED";
    status.innerText = "FULL - No entry allowed!";
  }
}

function increase() {
    count++;
    updateDisplay();
    update();
}

function decrease(){
    if (count > 0) {
        count--;
        update();
    }
    updateDisplay();
}

function reset(){
    count = 0;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("count").innerText = count;
}