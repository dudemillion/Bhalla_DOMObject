let div = document.getElementById("myDiv")
let i = 1;

let welcome = document.createElement("h1");
welcome.innerHTML = "Welcome to DOM homework";
div.appendChild(welcome);

let para = document.createElement("p");
para.innerHTML = "This is your first DOM homework assignment";
div.appendChild(para);

let thelist = document.createElement("ul");
thelist.innerHTML = "top 3 pets";
let listone = document.createElement("li");
let listtwo = document.createElement("li");
let listthree = document.createElement("li");
thelist.appendChild(listone);
thelist.appendChild(listtwo);
thelist.appendChild(listthree);
div.appendChild(thelist);

listone.innerHTML = "cat";
listtwo.innerHTML = "dog";
listthree.innerHTML = "dodecahedron";

welcome.classList.add("highlight");
let highlights = document.getElementsByClassName("highlight")
for (item of highlights) {
    item.style.backgroundColor = "BlueViolet";
}

let button = document.createElement("button");
document.body.appendChild(button);
button.innerHTML = "Add new list item";
button.addEventListener("click", function() {
    let newitem = document.createElement("li");
    newitem.innerHTML = "New List Item " + i;
    // long random color code i found online it just gets a random number in hexadecimal and converts it to color
    newitem.style.color = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, "0");
    i++;
    thelist.appendChild(newitem);
})

div.addEventListener("click", function() {
    div.style.backgroundColor = "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, "0");
})

