const text =
"acaa punya hadiah kecil yang aca buat khusus untukmu sayang. Semoga hadiah sederhana ini bisa membuat sayang tersenyum di hari ulang tahun sayang yang ke-20. 💙";

const typingText = document.getElementById("typingText");
const startBtn = document.getElementById("startBtn");

let index = 0;

function ketik() {

    if (index < text.length) {

        typingText.innerHTML += text.charAt(index);

        index++;

        setTimeout(ketik, 40);

    } else {

        startBtn.style.display = "inline-block";

    }

}

ketik();

startBtn.addEventListener("click", function () {
    window.location.href = "envelope.html";
});

function bubble(){
const b=document.createElement("div");
b.className="bubble";
b.innerHTML="💙";
b.style.left=Math.random()*100+"vw";
document.body.appendChild(b);
setTimeout(()=>{
b.remove();
},10000);
}

setInterval(bubble,800);

/* ========================= */
/* CURSOR LOVE EFFECT */
/* ========================= */

document.addEventListener("mousemove", function(e){

    const heart = document.createElement("div");

    heart.className = "cursor-heart";

    const icons = ["💙","🤍","✨"];

    heart.innerHTML = icons[Math.floor(Math.random()*icons.length)];

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(function(){
        heart.remove();
    },1000);

});
/* ========================= */
/* SHOOTING STAR */
/* ========================= */

function shootingStar(){

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.left = Math.random()*window.innerWidth + "px";
    star.style.top = Math.random()*200 + "px";

    document.body.appendChild(star);

    let x = 0;
    let y = 0;

    const move = setInterval(()=>{

        x += 15;
        y += 15;

        star.style.transform =
        `translate(${x}px, ${y}px)`;

    },20);

    setTimeout(()=>{

        clearInterval(move);
        star.remove();

    },1000);

}

setInterval(shootingStar,5000);
window.addEventListener("load",function(){

setTimeout(function(){

const loader=document.getElementById("loader");

loader.style.opacity="0";

setTimeout(function(){

loader.style.display="none";

},1000);

},3000);

});
