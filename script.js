// ===============================
// NEZHA LOGIN SYSTEM
// Username : admin
// Password : 123456
// ===============================

const loginBox = document.getElementById("loginBox");
const welcome = document.getElementById("welcome");
const error = document.getElementById("error");

function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "admin" && password === "123456") {

        error.innerHTML = "";

        loginBox.style.transition = "0.8s";
        loginBox.style.opacity = "0";
        loginBox.style.transform = "scale(0.8)";

        setTimeout(() => {

            loginBox.style.display = "none";

            welcome.style.display = "block";

            welcome.animate([
                {
                    opacity: 0,
                    transform: "translate(-50%,-40%) scale(.8)"
                },
                {
                    opacity: 1,
                    transform: "translate(-50%,-50%) scale(1)"
                }
            ], {
                duration: 1200,
                easing: "ease-out"
            });

        }, 800);

    } else {

        error.innerHTML = "❌ Username หรือ Password ไม่ถูกต้อง";

        const card = document.querySelector(".card");

        card.animate([
            { transform: "translateX(0)" },
            { transform: "translateX(-12px)" },
            { transform: "translateX(12px)" },
            { transform: "translateX(-8px)" },
            { transform: "translateX(8px)" },
            { transform: "translateX(0)" }
        ], {
            duration: 400
        });

    }

}

// กด Enter เพื่อ Login
document.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {
        login();
    }

});

// ===============================
// FIRE PARTICLES
// ===============================

setInterval(() => {

    const fire = document.createElement("span");

    fire.style.position = "fixed";
    fire.style.left = Math.random() * window.innerWidth + "px";
    fire.style.bottom = "-20px";

    let size = Math.random() * 10 + 6;

    fire.style.width = size + "px";
    fire.style.height = size + "px";

    fire.style.borderRadius = "50%";

    fire.style.pointerEvents = "none";

    fire.style.background =
        `rgb(255,${Math.floor(Math.random()*150+80)},0)`;

    fire.style.boxShadow =
        "0 0 15px orange,0 0 30px red";

    fire.style.zIndex = "-1";

    document.body.appendChild(fire);

    fire.animate([

        {
            transform:
            "translateY(0) scale(1)",
            opacity: 1
        },

        {
            transform:
            `translateY(-${window.innerHeight}px)
             translateX(${Math.random()*120-60}px)
             scale(.2)`,

            opacity: 0
        }

    ],{

        duration:3000+Math.random()*2000,
        easing:"linear"

    });

    setTimeout(()=>{
        fire.remove();
    },5000);

},120);


// ===============================
// SPARK EFFECT
// ===============================

setInterval(()=>{

    const spark=document.createElement("div");

    spark.innerHTML="✨";

    spark.style.position="fixed";

    spark.style.left=Math.random()*window.innerWidth+"px";

    spark.style.top=Math.random()*window.innerHeight+"px";

    spark.style.fontSize=(Math.random()*12+10)+"px";

    spark.style.opacity=".8";

    spark.style.pointerEvents="none";

    spark.style.animation="spark 1s linear";

    document.body.appendChild(spark);

    setTimeout(()=>{
        spark.remove();
    },1000);

},500);


// ===============================
// LIGHTNING FLASH
// ===============================

setInterval(()=>{

    if(Math.random()>0.85){

        document.body.animate([

            {filter:"brightness(1)"},

            {filter:"brightness(1.8)"},

            {filter:"brightness(1)"}

        ],{

            duration:250

        });

    }

},3000);