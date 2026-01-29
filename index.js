let increase = document.getElementById("count-el");
let savel = document.getElementById("save");
let count = 0
function increment(){
    count += 1
    increase.textContent = count
}
function save(){
let countStr = count + " - "
savel.textContent += countStr
increase.textContent = 0
count = 0
}