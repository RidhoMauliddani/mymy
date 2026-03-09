function startBirthday(){

let count = 3;

let timer = setInterval(function(){

document.getElementById("countdown").innerHTML = count;

count--;

if(count < 0){

clearInterval(timer);

document.getElementById("countdown").style.display = "none";

/* tampilkan pesan */
document.getElementById("message").classList.remove("hidden");

/* tampilkan galeri foto */
document.getElementById("gallery").classList.remove("hidden");

/* jalankan confetti */
launchConfetti();

}

},1000);

}


/* confetti ulang tahun */

function launchConfetti(){

confetti({
particleCount:200,
spread:120,
origin:{y:0.6}
});

}


/* animasi love jatuh */

function createHeart(){

let heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML = "❤️";

/* posisi random */

heart.style.left = Math.random() * 100 + "vw";

/* ukuran random */

heart.style.fontSize = (Math.random()*20 + 15) + "px";

/* durasi jatuh random */

heart.style.animationDuration = (Math.random()*3 + 3) + "s";

document.body.appendChild(heart);

/* hapus setelah selesai */

setTimeout(()=>{
heart.remove();
},6000);

}


/* jalankan animasi love terus */

setInterval(createHeart,300);