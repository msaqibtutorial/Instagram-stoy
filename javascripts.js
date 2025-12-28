var box = document.querySelector(".box");
var heart = document.getElementById("heart");


box.addEventListener("dblclick", function () {

    heart.style.transform = 'translate(-50%, -50%) scale(1)';
    heart.style.opacity = 0.8;

    setTimeout(function () {
        heart.style.opacity = 0;
    }, 2000);

    setTimeout(function (){
        heart.style.transform = 'translate(-50%, -50%) scale(0)';
    }, 3000);
})
