
function handleClick(a) {
    console.log("clicked", a)
    var audio;
    switch (a) {
        case "w":
            audio = new Audio("./sounds/tom-1.mp3")
            break;
        case "a":
            audio = new Audio("./sounds/tom-2.mp3")
            break;
        case "s":
            audio = new Audio("./sounds/tom-3.mp3")
            break;
        case "d":
            audio = new Audio("./sounds/tom-4.mp3")
            break;
        case "j":
            audio = new Audio("./sounds/snare.mp3")
            break;
        case "k":
            audio = new Audio("./sounds/crash.mp3")
            break;
        case "l":
            audio = new Audio("./sounds/kick-bass.mp3")
            break;
        default:
            break;
    }
    audio.play();
}

var buttons = document.querySelectorAll(".drum")//.addEventListener("click",handleClick)


for( i=0; i<buttons.length; i++){
buttons[i].addEventListener("click",function() {
    // console.log(this.innerHTML)
    // this.style.color = "white";
    handleClick(this.innerHTML)
})
}

