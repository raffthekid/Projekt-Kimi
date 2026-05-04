
// SCENE
let scene = new THREE.Scene();

// CAMERA
let camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / 600,
    0.1,
    1000
);
camera.position.z = 6;

// RENDERER
let renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, 600);
document.getElementById("earth-container").appendChild(renderer.domElement);

// LIGHT (dielli)
let light = new THREE.PointLight(0xffffff, 2);
light.position.set(5,3,5);
scene.add(light);

// 🌍 TOKA REALISTE (TEXTURE E MIRË)
let earth = new THREE.Mesh(
    new THREE.SphereGeometry(2, 64, 64),
    new THREE.MeshStandardMaterial({
        map: new THREE.TextureLoader().load(
            "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg"
        )
    })
);
scene.add(earth);

// 🌫️ ATMOSFERA (GLOW REALISTIC)
let atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 64, 64),
    new THREE.MeshBasicMaterial({
        color: 0x00f7ff,
        transparent: true,
        opacity: 0.15
    })
);
scene.add(atmosphere);

// 🌙 HËNA
let moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 32, 32),
    new THREE.MeshStandardMaterial({
        map: new THREE.TextureLoader().load(
            "https://threejs.org/examples/textures/moon_1024.jpg"
        )
    })
);
scene.add(moon);

// 🌌 YJE REALISTE
for(let i=0;i<400;i++){
    let star = new THREE.Mesh(
        new THREE.SphereGeometry(0.03),
        new THREE.MeshBasicMaterial({color:0xffffff})
    );

    star.position.set(
        (Math.random()-0.5)*80,
        (Math.random()-0.5)*80,
        (Math.random()-0.5)*80
    );

    scene.add(star);
}

// ANIMATION
let angle = 0;

function animate(){
    requestAnimationFrame(animate);

    earth.rotation.y += 0.002;

    atmosphere.rotation.y = earth.rotation.y;

    angle += 0.01;
    moon.position.x = Math.cos(angle)*4;
    moon.position.z = Math.sin(angle)*4;
    moon.position.y = 0.5;

    renderer.render(scene,camera);
}

animate();

// RESIZE FIX
window.addEventListener("resize",()=>{
    renderer.setSize(window.innerWidth,600);
});
const quiz = [
    {
        q: "Sa % e atmosferës është Azot?",
        answers: ["78%", "21%", "50%"],
        correct: 0
    },
    {
        q: "Cili element jep energji në qelizë?",
        answers: ["Fosfori", "Squfuri", "Heliumi"],
        correct: 0
    },
    {
        q: "Në cilën molekulë gjendet fosfori?",
        answers: ["ATP", "Uji", "CO2"],
        correct: 0
    },
    {
        q: "Çfarë bën squfuri?",
        answers: ["Ndihmon enzimat", "Bën ujë", "Nuk ka rol"],
        correct: 0
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    const q = quiz[current];

    document.getElementById("question").innerText = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((ans, i) => {
        const btn = document.createElement("button");
        btn.innerText = ans;

        btn.onclick = () => {
            if (i === q.correct) {
                score++;
            }

            current++;

            if (current < quiz.length) {
                loadQuestion();
            } else {
                document.getElementById("question").innerText = "Quiz përfundoi!";
                answersDiv.innerHTML = "";
                document.getElementById("score").innerText =
                    "Rezultati yt: " + score + "/" + quiz.length;
            }
        };

        answersDiv.appendChild(btn);
    });
}

loadQuestion();