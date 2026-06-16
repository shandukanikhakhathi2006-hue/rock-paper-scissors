const score = JSON.parse(localStorage.getItem('score')) || {

wins: 0,
loss: 0,
ties: 0
}
updateSTextcore()
let isautoplaying = false
setintervalid;
/*Function for playing the game*/
function autoPlay(){
if (!isautoplaying ){
setintervalid=  setInterval((autoMove)=>{
autoMove =pickComputerMove()
playGame(autoMove)
  document.querySelector('.auto-play').innerText ='Stop'
},1000)
isautoplaying = true
}else{
clearInterval(setintervalid)
isautoplaying = false
document.querySelector('.auto-play').innerText ='Auto play'
}  
}



function playGame(move){

const computerMove = pickComputerMove()
let result='';

if (move === 'Rock'){       
if (computerMove==='Rock'){
result ='Tie';

}else if (computerMove ==='Paper'){
result ='You lost';
}else if (computerMove ==='Scissor'){
result ='You won';
}

} 

if (move === 'Paper'){
if (computerMove==='Rock'){
result ='You won';

}else if (computerMove ==='Paper'){
result ='Tie';
}else if (computerMove ==='Scissor'){
result ='You lost';
}

}
if (move === 'Scissor'){
if (computerMove ==='Rock'){
result ='You lost';
}else if (computerMove ==='Paper'){
result ='You won';
}else if (computerMove ==='Scissor'){
result ='Tie';
}
}

if (result === 'You won'){
score.wins +=1;
}else if (result === 'You lost'){
score.loss +=1;
}else if (result === 'Tie'){
score.ties +=1;
}
localStorage.setItem('score',JSON.stringify(score))

updateSTextcore()

document.querySelector('.js-result-text') 
.innerHTML = result    

document.querySelector('.js-move-text')
.innerHTML = `You <img class="move-image" src="Rock paper scissors-images/${move}-emoji.png" >, computer <img class="move-image" src="Rock paper scissors-images/${computerMove}-emoji.png" >`

}




/*Function for determining a computer move*/
function pickComputerMove() {

let computerMove='';
const randomNumber = Math.random();
if (randomNumber>=0 && randomNumber<1/3){
computerMove = 'Rock';
} else if (randomNumber >=1/3 && randomNumber<2/3){
computerMove ='Paper';

}else if (randomNumber >=2/3 && randomNumber<1){
computerMove ='Scissor';
}
return computerMove
}

function updateSTextcore(){
document.querySelector('.js-score-text')
.innerHTML = `wins: ${score.wins} , losses: ${score.loss} , Ties: ${score.ties}`;

}
function reset(){
document.querySelector('.js-result-text') 
.innerHTML = ''    

document.querySelector('.js-move-text')
.innerHTML = ''

clearInterval(setintervalid)
isautoplaying = false
document.querySelector('.auto-play').innerText ='Auto play'
}  
document.querySelector('.rock-button').addEventListener('click',()=>{
  playGame('Rock')

})
document.querySelector('.paper-button').addEventListener('click',()=>{
  playGame('Paper')
})

document.querySelector('.scissor-button').addEventListener('click',()=>{
  playGame('Scissor')
})



