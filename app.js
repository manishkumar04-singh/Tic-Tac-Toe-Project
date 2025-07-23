
let ConfirmBtn=document.querySelector('#a1');

function SavingName(){
    let inputBox=document.querySelector('#side-drawer input');
    let PlayerName=inputBox.value;
    let inputError=document.querySelector('#side-drawer span');
    inputError.textContent='Please enter a valid name!';
    
    if(PlayerName.length===0){
        let inputError=document.querySelector('#side-drawer span');
        inputError.textContent='Please enter a valid name!';
        ConfirmBtn.href='#side-drawer';
        inputError.style.display='block';
        inputBox.style.backgroundColor=' rgba(252, 79, 79, 1)';
    }else{
        let Player1= document.querySelector('#li1 h3');
        Player1.textContent=PlayerName;
        ConfirmBtn.href='#';
    }
}

ConfirmBtn.addEventListener('click',SavingName);


let ConfirmBtn1=document.querySelector('#a2');
function SavingName1(){
    let inputBox=document.querySelector('#side-drawer1 input');
    let PlayerName=inputBox.value;
    let inputError=document.querySelector('#side-drawer1 span');
    inputError.textContent='Please enter a valid name!';
    
    if(PlayerName.length===0){
        let inputError=document.querySelector('#side-drawer1 span');
        inputError.textContent='Please enter a valid name!';
        ConfirmBtn1.href='#side-drawer1';
        inputError.style.display='block';
        inputBox.style.backgroundColor=' rgba(252, 79, 79, 1)';
    }else{
        let Player2= document.querySelector('#li2 h3');
        Player2.textContent=PlayerName;
        ConfirmBtn1.href='#'
    }
    
}

ConfirmBtn1.addEventListener('click',SavingName1);

let button3=document.querySelector('#section-2 button');
let currentPlayer='X';
let gameOver=false;
let count1=0;
let count2=0;

function creatingBoxes(){
    gameOver=false;
    let parentElement=document.querySelector('#main-game');
    parentElement.innerHTML='';

    let parent = document.querySelector('#store-win');
    if (parent) {
        let winName = parent.querySelector('h2');
        let para = parent.querySelector('p');
        winName.textContent = '';
        para.textContent = '';
        parent.style.backgroundColor = '';
        parent.style.width = '';
        parent.style.padding = '';
    }

    for(let i=1;i<=9;i++){
        let box=document.createElement('div');
        box.id='box'+i;
        box.style.display='block';
        box.style.width='75px';
        box.style.height='75px';
        box.boxSizing='border-box';
        box.style.backgroundColor=' rgba(227, 164, 214, 1)';

        box.addEventListener('click',function(){
            if(box.textContent==='' && !gameOver) {
                box.textContent=currentPlayer;
                box.style.fontSize='50px';
                if(box.textContent==='X'){
                    box.style.backgroundColor='rgb(4, 0, 255)';
                }else{
                    box.style.backgroundColor='rgb(255, 0, 0)';
                }

                if(currentPlayer==='X'){
                    currentPlayer='O';
                }else{
                    currentPlayer='X';
                }
            }
            if((document.querySelector('#box1').textContent==='X' && document.querySelector('#box2').textContent==='X' && document.querySelector('#box3').textContent==='X') || (document.querySelector('#box4').textContent==='X' && document.querySelector('#box5').textContent==='X' && document.querySelector('#box6').textContent==='X') || (document.querySelector('#box7').textContent==='X' && document.querySelector('#box8').textContent==='X' && document.querySelector('#box9').textContent==='X') || (document.querySelector('#box1').textContent==='X' && document.querySelector('#box4').textContent==='X' && document.querySelector('#box7').textContent==='X') || (document.querySelector('#box2').textContent==='X' && document.querySelector('#box5').textContent==='X' && document.querySelector('#box8').textContent==='X') || (document.querySelector('#box3').textContent==='X' && document.querySelector('#box6').textContent==='X' && document.querySelector('#box9').textContent==='X') || (document.querySelector('#box1').textContent==='X' && document.querySelector('#box5').textContent==='X' && document.querySelector('#box9').textContent==='X') || (document.querySelector('#box3').textContent==='X' && document.querySelector('#box5').textContent==='X' && document.querySelector('#box7').textContent==='X') && !gameOver) {
                let parent=document.querySelector('#store-win');
                let winName=document.querySelector('#store-win h2');
                let para=document.querySelector('#store-win p');
                let playername=document.querySelector('#li1 h3');
                let Score=document.querySelector('#li1 p');

                winName.textContent="YOU WON"+" "+playername.textContent+'!'
                winName.style.fontSize='42px';
                winName.style.color='white';
                winName.style.fontWeight='bold';
                winName.style.marginBottom='2px';
                winName.style.marginTop='14px';
                parent.style.width='630px';
                parent.style.backgroundColor='rgba(68, 65, 244, 1)';
                parent.style.padding='16px';
                parent.style.textAlign='center';
                parent.style.margin='0 auto 0 auto';
                parent.style.marginTop='26px';
                para.textContent="Click"+" "+'"Start new game"'+" "+"above, to start a new game!";
                para.style.fontWeight='bold';
                para.style.marginTop='1px';
                para.style.fontSize='20px';
                para.style.color='white';
                
                count1++;
                Score.textContent=count1;
                gameOver=true;
            }else if((document.querySelector('#box1').textContent==='O' && document.querySelector('#box2').textContent==='O' && document.querySelector('#box3').textContent==='O') || (document.querySelector('#box4').textContent==='O' && document.querySelector('#box5').textContent==='O' && document.querySelector('#box6').textContent==='O') || (document.querySelector('#box7').textContent==='O' && document.querySelector('#box8').textContent==='O' && document.querySelector('#box9').textContent==='O') || (document.querySelector('#box1').textContent==='O' && document.querySelector('#box4').textContent==='O' && document.querySelector('#box7').textContent==='O') || (document.querySelector('#box2').textContent==='O' && document.querySelector('#box5').textContent==='O' && document.querySelector('#box8').textContent==='O') || (document.querySelector('#box3').textContent==='O' && document.querySelector('#box6').textContent==='O' && document.querySelector('#box9').textContent==='O') || (document.querySelector('#box1').textContent==='O' && document.querySelector('#box5').textContent==='O' && document.querySelector('#box9').textContent==='O') || (document.querySelector('#box3').textContent==='O' && document.querySelector('#box5').textContent==='O' && document.querySelector('#box7').textContent==='O')  && !gameOver) {
                let parent1=document.querySelector('#store-win');
                let winName1=document.querySelector('#store-win h2');
                let para1=document.querySelector('#store-win p');
                let playername1=document.querySelector('#li2 h3');
                let Score1=document.querySelector('#li2 p');

                winName1.textContent="YOU WON"+" "+playername1.textContent+'!'
                winName1.style.fontSize='42px';
                winName1.style.color='white';
                winName1.style.fontWeight='bold';
                winName1.style.marginBottom='2px';
                winName1.style.marginTop='14px';
                parent1.style.width='630px';
                parent1.style.backgroundColor='rgba(24, 20, 235, 1)';
                parent1.style.padding='15px';
                parent1.style.textAlign='center';
                parent1.style.margin='0 auto 0 auto';
                parent1.style.marginTop='26px';
                para1.textContent="Click"+" "+'"Start new game"'+" "+"above, to start a new game!";
                para1.style.fontWeight='bold';
                para1.style.marginTop='1px';
                para1.style.fontSize='20px';
                para1.style.color='white';
                
                count2++;
                Score1.textContent=count2;

                gameOver=true;
            }else if(document.querySelector('#box1').textContent!=='' && document.querySelector('#box2').textContent!=='' && document.querySelector('#box3').textContent!=='' && document.querySelector('#box4').textContent!=='' && document.querySelector('#box5').textContent!=='' && document.querySelector('#box6').textContent!=='' && document.querySelector('#box7').textContent!=='' && document.querySelector('#box8').textContent!=='' && document.querySelector('#box9').textContent!==''){
                let parent33 = document.querySelector('#store-win');
                let winName3 = parent33.querySelector('h2');
                let para3 = parent33.querySelector('p');
                winName3.textContent = "It's a Draw!";
                winName3.style.fontSize = '42px';
                winName3.style.color = 'white';
                winName3.style.fontWeight = 'bold';
                winName3.style.marginBottom='2px';
                winName3.style.marginTop='14px';
                parent33.style.width = '630px';
                parent33.style.backgroundColor = 'gray';
                parent33.style.padding = '16px';
                parent33.style.textAlign = 'center';
                parent33.style.margin='0 auto 0 auto';
                parent33.style.marginTop='26px';
                para3.textContent = 'Click "Start new game" above, to start a new game!';
                para3.style.fontWeight = 'bold';
                para3.style.fontSize = '20px';
                para3.style.marginTop='1px';
                para3.style.color = 'white';

                gameOver=true;

            }    
        }); 
        parentElement.append(box);
    }

    parentElement.style.display='grid';
    parentElement.style.gridTemplateColumns = 'repeat(3, 1fr)'; 
    parentElement.style.width='180px';
    parentElement.style.gap='10px';
    parentElement.style.margin='0 auto';
    parentElement.style.marginTop='45px';
    parentElement.style.boxSizing='border-box';
    
}

button3.addEventListener('click',creatingBoxes);

