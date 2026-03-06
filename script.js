const canvas = document.getElementById("space")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let stars = []

for(let i=0;i<300;i++){

stars.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speed:Math.random()*0.5
})

}

function animate(){

ctx.fillStyle="#02030a"
ctx.fillRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="white"

stars.forEach(s=>{

s.y+=s.speed

if(s.y>canvas.height){
s.y=0
s.x=Math.random()*canvas.width
}

ctx.beginPath()
ctx.arc(s.x,s.y,s.size,0,Math.PI*2)
ctx.fill()

})

requestAnimationFrame(animate)

}

animate()

const words=[
"VOCÊ ENTROU NO SITE DO DEDÃO",
"DESENVOLVEDOR DO FUTURO",
"ACESSO LIBERADO"
]

let i=0
let j=0

function type(){

if(i<words.length){

let current=words[i]
let letter=current.slice(0,++j)

document.querySelector(".typing").textContent=letter

if(letter.length===current.length){
i++
j=0
}

setTimeout(type,90)

}

}

type()