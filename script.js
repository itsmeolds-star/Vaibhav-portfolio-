const skills=[
 {icon:"🎨",name:"Art & Drawing",desc:"Exploring creativity through drawing and artistic expression."},
 {icon:"♟️",name:"Chess",desc:"Enjoying strategy, problem-solving and critical thinking."},
 {icon:"🧩",name:"Cube Solving",desc:"Learning patterns and solving Rubik's Cubes."},
 {icon:"⚡",name:"Quick Learning",desc:"I tend to understand and pick up new skills quickly."},
 {icon:"💡",name:"Creative Thinking",desc:"Exploring different ideas and approaches."},
 {icon:"💻",name:"Technology",desc:"Interested in computers, websites and digital creativity."}
];
const hobbies=[
 ["📚","Learning New Things","Always curious to discover something new."],
 ["🎨","Drawing","Enjoying art and creative expression."],
 ["♟️","Playing Chess","Exploring strategies and challenges."],
 ["💻","Exploring Technology","Learning about computers and digital tools."],
 ["🧩","Solving Puzzles","Enjoying logic and problem-solving."]
];
document.getElementById("skillsGrid").innerHTML=skills.map(s=>`
 <article class="skill-card"><div class="skill-icon">${s.icon}</div><h3>${s.name}</h3><p>${s.desc}</p></article>
`).join("");
document.getElementById("hobbiesList").innerHTML=hobbies.map(h=>`
 <article class="hobby-item"><div class="hobby-icon">${h[0]}</div><div><h3>${h[1]}</h3><p>${h[2]}</p></div></article>
`).join("");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>navLinks.classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));
const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const upload=document.getElementById("videoUpload");
const video=document.getElementById("introVideo");
const source=document.getElementById("videoSource");
const placeholder=document.getElementById("videoPlaceholder");
let currentVideoURL=null;
upload.addEventListener("change",()=>{
 const file=upload.files[0];
 if(!file)return;
 if(!file.type.startsWith("video/")){alert("Please select a valid video file.");upload.value="";return;}
 if(currentVideoURL)URL.revokeObjectURL(currentVideoURL);
 currentVideoURL=URL.createObjectURL(file);
 source.src=currentVideoURL;
 video.load();video.classList.add("active");placeholder.style.display="none";
});
document.getElementById("year").textContent=new Date().getFullYear();
