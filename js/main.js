/* ===========================
   PRELOADER
=========================== */

window.addEventListener("load", () => {

    const preloader =
    document.getElementById("preloader");

    if(preloader){

        preloader.classList.add("hide");

        setTimeout(()=>{
            preloader.remove();
        },500);

    }

});

/* ===========================
   MOBILE MENU
=========================== */

const mobileBtn =
document.querySelector(".mobile-menu-btn");

const navbar =
document.querySelector(".navbar");

if(mobileBtn){

    mobileBtn.addEventListener("click",()=>{

        navbar.classList.toggle("active");

        if(navbar.classList.contains("active")){
            mobileBtn.innerHTML = "✕";
        }else{
            mobileBtn.innerHTML = "☰";
        }

    });

}

/* ===========================
   CLOSE MENU ON CLICK
=========================== */

document
.querySelectorAll(".navbar a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        if(navbar){

            navbar.classList.remove("active");

        }

        if(mobileBtn){

            mobileBtn.innerHTML = "☰";

        }

    });

});

/* ===========================
   ACTIVE NAVBAR LINK
=========================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href") ===
            `#${current}`
        ){

            link.classList.add("active");

        }

    });

});

/* ===========================
   SCROLL REVEAL
=========================== */

const revealElements =
document.querySelectorAll(
    ".skill-box,.project-card,.qa-card,.security-card,.certificate-card,.snapshot-card,.research-card"
);

const revealObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "show-animation"
            );

        }

    });

},
{
    threshold:0.15
}

);

revealElements.forEach(element=>{

    revealObserver.observe(element);

});

/* ===========================
   HERO TYPEWRITER
=========================== */

const typeTarget =
document.querySelector(".hero h2");

if(typeTarget){

    const text =
    "Software Engineer | QA Engineer | Cybersecurity Researcher";

    typeTarget.innerHTML = "";

    let i = 0;

    function typeWriter(){

        if(i < text.length){

            typeTarget.innerHTML +=
            text.charAt(i);

            i++;

            setTimeout(
                typeWriter,
                50
            );

        }

    }

    typeWriter();

}

/* ===========================
   COUNTER ANIMATION
=========================== */

const counters =
document.querySelectorAll(
    ".snapshot-card h3"
);

const counterObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter =
            entry.target;

            const finalValue =
            counter.innerText;

            const number =
            parseInt(finalValue);

            if(isNaN(number))
                return;

            let current = 0;

            const speed =
            Math.ceil(number / 40);

            const updateCounter = ()=>{

                current += speed;

                if(current > number){

                    current = number;

                }

                counter.innerText =
                current +
                finalValue.replace(
                    number,
                    ""
                );

                if(current < number){

                    requestAnimationFrame(
                        updateCounter
                    );

                }

            };

            updateCounter();

            counterObserver.unobserve(
                counter
            );

        }

    });

},
{
    threshold:0.5
}

);

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

/* ===========================
   PROJECT CARD GLOW
=========================== */

const cards =
document.querySelectorAll(
    ".project-card"
);

cards.forEach(card=>{

    card.addEventListener(
        "mousemove",
        e=>{

            const rect =
            card.getBoundingClientRect();

            const x =
            e.clientX - rect.left;

            const y =
            e.clientY - rect.top;

            card.style.background =
            `
            radial-gradient(
                circle at ${x}px ${y}px,
                rgba(0,212,255,.25),
                rgba(18,26,53,.95)
            )
            `;

        }
    );

    card.addEventListener(
        "mouseleave",
        ()=>{

            card.style.background =
            "rgba(18,26,53,.7)";

        }
    );

});

/* ===========================
   SMOOTH SCROLL
=========================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
            document.querySelector(
                this.getAttribute("href")
            );

            if(target){

                window.scrollTo({
                    top:
                    target.offsetTop - 80,
                    behavior:"smooth"
                });

            }

        }
    );

});

/* ===========================
   SCROLL TO TOP BUTTON
=========================== */

const scrollBtn =
document.createElement("button");

scrollBtn.id =
"scrollTopBtn";

scrollBtn.innerHTML =
"↑";

document.body.appendChild(
    scrollBtn
);

window.addEventListener(
    "scroll",
    ()=>{

        if(window.scrollY > 500){

            scrollBtn.classList.add(
                "show"
            );

        }else{

            scrollBtn.classList.remove(
                "show"
            );

        }

    }
);

scrollBtn.addEventListener(
    "click",
    ()=>{

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    }
);

/* ===========================
   PARTICLE BACKGROUND
=========================== */

const canvas =
document.createElement("canvas");

canvas.id =
"particles-canvas";

document.body.prepend(canvas);

const ctx =
canvas.getContext("2d");

let particles = [];

function resizeCanvas(){

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);

class Particle{

    constructor(){

        this.x =
        Math.random() *
        canvas.width;

        this.y =
        Math.random() *
        canvas.height;

        this.size =
        Math.random() * 3 + 1;

        this.speedX =
        Math.random() * 1 - .5;

        this.speedY =
        Math.random() * 1 - .5;

    }

    update(){

        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x > canvas.width)
            this.x = 0;

        if(this.x < 0)
            this.x = canvas.width;

        if(this.y > canvas.height)
            this.y = 0;

        if(this.y < 0)
            this.y = canvas.height;

    }

    draw(){

        ctx.fillStyle =
        "rgba(0,212,255,.7)";

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

}

for(let i=0;i<80;i++){

    particles.push(
        new Particle()
    );

}

function animateParticles(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(
        particle=>{

            particle.update();
            particle.draw();

        }
    );

    requestAnimationFrame(
        animateParticles
    );

}

animateParticles();

/* ===========================
   CONSOLE MESSAGE
=========================== */

console.log(
`
Harsha Manjunath Naik Portfolio
Software Engineer
QA Engineer
Cybersecurity Researcher
`
);