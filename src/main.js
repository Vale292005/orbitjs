const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.querySelector('#app').appendChild(canvas);

const sun = {
    radius: 40,
    color: '#FFD700'
};

function drawSun() {
    const centerx = canvas.width / 2;
    const centery = canvas.height / 2;

    ctx.beginPath();
    ctx.arc(centerx, centery, sun.radius, 0, Math.PI * 2);

    // Efecto de brillo
    ctx.shadowBlur = 30;
    ctx.shadowColor = "orange";

    ctx.fillStyle = sun.color;
    ctx.fill();
    ctx.closePath();
}

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    drawSun();
}

window.addEventListener('resize', resize);

resize();
const planets=[
    { name: "Mercurio", orbitRadius: 70,  angle: 0, speed: 0.04,  radius: 4,  color: '#A5A5A5' },
    { name: "Venus",    orbitRadius: 100, angle: 0, speed: 0.015, radius: 9,  color: '#E3BB76' },
    { name: "Tierra",   orbitRadius: 140, angle: 0, speed: 0.01,  radius: 10, color: '#2271B3',moon:{orbitRadius:20,angle:0,speed:0.05,radius:3,color:'#D1D1D1'} },
    { name: "Marte",    orbitRadius: 180, angle: 0, speed: 0.008, radius: 7,  color: '#E27D60' },
    { name: "Júpiter", orbitRadius: 260, angle: 0, speed: 0.005, radius: 22, color: '#D39C7E', glow: 25 },
    { name: "Saturno", orbitRadius: 340, angle: 0, speed: 0.003, radius: 18, color: '#C5AB6E', glow: 15, hasRings: true },
    { name: "Urano",    orbitRadius: 410, angle: 0, speed: 0.002, radius: 14, color: '#BBE1E4' },
    { name: "Neptuno",  orbitRadius: 470, angle: 0, speed: 0.001, radius: 13, color: '#6081FF' }
];
function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawSun();
    const centerx=window.innerWidth/2;
    const centery=window.innerHeight/2;

    planets.forEach(p =>{
        const planetx=centerx+p.orbitRadius*Math.cos(p.angle);
        const planety=centery+p.orbitRadius*Math.sin(p.angle);

        ctx.beginPath();
        ctx.arc(planetx,planety,p.radius,0,Math.PI*2);
        ctx.fillStyle=p.color;
        ctx.shadowBlur=p.glow||10;
        ctx.shadowColor=p.color;
        ctx.fill();
        ctx.closePath();

        if(p.hasRings){
            ctx.beginPath();
            ctx.arc(planetx,planety,p.radius+8,0,Math.PI*2);
            ctx.strokeStyle="rgba(197,110,0.5";
            ctx.lineWidth=4;
            ctx.shadowBlur=0;
            ctx.stroke();
            ctx.closePath();
        }

        if(p.moon){
            const moonx=planetx+p.moon.orbitRadius*Math.cos(p.moon.angle);
            const moony=planety+p.moon.orbitRadius*Math.sin(p.moon.angle);
            ctx.beginPath();
            ctx.arc(moonx,moony,p.moon.radius,0,Math.PI*2);
            ctx.shadowBlur=5;
            ctx.fillStyle=p.moon.color;
            ctx.shadowColor=p.moon.color;
            ctx.fill();
            ctx.closePath();

            p.moon.angle+=p.moon.speed;
        }

        p.angle+=p.speed;
    });

    requestAnimationFrame(animate);
}
animate();