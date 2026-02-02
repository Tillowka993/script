let div = document.getElementById("quti");
div.style.width = "500px";
div.style.margin = "auto"
let size = ["10px", "15px", "20px",];
let spiska = ["red", "orange", "yellow", "green", "blue", "indigo", "violet","purple"];
let radius = ["70px","50px","100px"]
let h2 = document.getElementsByTagName("h2");
let p = document.getElementsByTagName("p");
let img = document.getElementsByTagName("img");
for (let index = 0; index < p.length; index++) {
     p[index].style.color = spiska[index % spiska.length];
    p[index].style.fontSize = size[index % size.length];
    
}
for (let index = 0; index < h2.length; index++) {
   h2[index].style.color = spiska[index % spiska.length];
   
   
    
}
for (let index = 0; index < img.length; index++) {
    img[index].style.borderColor = spiska[index];
    img[index].style.borderWidth = "4px";
    img[index].style.borderStyle = "solid";
    img[index].style.borderRadius = radius[index % radius.length];
    
}
