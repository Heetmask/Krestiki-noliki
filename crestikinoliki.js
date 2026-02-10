count = 0;
document.querySelectorAll('.element')
.forEach((element,index) => {
    element.addEventListener('click', () =>{
        if(document.querySelector('.result').innerHTML.length !== 0){
    for(let i = 0; i<field.length;i++){
           field[i-1].disabled = true;
            }
    
}

        if(element.innerHTML.length === 0){
                element.innerHTML = 'x';
                    count ++;
                    if(count % 2 === 0){
                        element.innerHTML = 'o';
                    }
                    win();
                    }
  })
})

let field = document.querySelectorAll('.element');

function win(){
if(field[0].innerHTML === 'x' && field[4].innerHTML === 'x' && field[8].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins';
    field[0].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[8].setAttribute('style', 'color:green');
}
if(field[0].innerHTML === 'x' && field[1].innerHTML === 'x' && field[2].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins';
    field[0].setAttribute('style', 'color:green');
    field[1].setAttribute('style', 'color:green');
    field[2].setAttribute('style', 'color:green');
}
if(field[0].innerHTML === 'x' && field[3].innerHTML === 'x' && field[6].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins';
    field[0].setAttribute('style', 'color:green');
    field[3].setAttribute('style', 'color:green');
    field[6].setAttribute('style', 'color:green');
}
if(field[1].innerHTML === 'x' && field[4].innerHTML === 'x' && field[7].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins';
    field[1].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[7].setAttribute('style', 'color:green');
}
if(field[2].innerHTML === 'x' && field[5].innerHTML === 'x' && field[8].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins';
    field[2].setAttribute('style', 'color:green');
    field[5].setAttribute('style', 'color:green');
    field[8].setAttribute('style', 'color:green');
}
if(field[2].innerHTML === 'x' && field[4].innerHTML === 'x' && field[6].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins'
    field[2].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[6].setAttribute('style', 'color:green');
}
if(field[3].innerHTML === 'x' && field[4].innerHTML === 'x' && field[5].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins'
    field[3].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[5].setAttribute('style', 'color:green');
}
if(field[6].innerHTML === 'x' && field[7].innerHTML === 'x' && field[8].innerHTML === 'x'){
    document.querySelector('.result').innerHTML = 'First player wins'
    field[6].setAttribute('style', 'color:green');
    field[7].setAttribute('style', 'color:green');
    field[8].setAttribute('style', 'color:green');
}

if(field[0].innerHTML === 'o' && field[4].innerHTML === 'o' && field[8].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[0].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[8].setAttribute('style', 'color:green');
}
if(field[0].innerHTML === 'o' && field[1].innerHTML === 'o' && field[2].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[0].setAttribute('style', 'color:green');
    field[1].setAttribute('style', 'color:green');
    field[2].setAttribute('style', 'color:green');
}
if(field[0].innerHTML === 'o' && field[3].innerHTML === 'o' && field[6].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[0].setAttribute('style', 'color:green');
    field[3].setAttribute('style', 'color:green');
    field[6].setAttribute('style', 'color:green');
}
if(field[1].innerHTML === 'o' && field[4].innerHTML === 'o' && field[7].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[1].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[7].setAttribute('style', 'color:green');
}

if(field[2].innerHTML === 'o' && field[5].innerHTML === 'o' && field[8].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[2].setAttribute('style', 'color:green');
    field[5].setAttribute('style', 'color:green');
    field[8].setAttribute('style', 'color:green');
}

if(field[2].innerHTML === 'o' && field[4].innerHTML === 'o' && field[6].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[2].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[6].setAttribute('style', 'color:green');
}
if(field[3].innerHTML === 'o' && field[4].innerHTML === 'o' && field[5].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[3].setAttribute('style', 'color:green');
    field[4].setAttribute('style', 'color:green');
    field[5].setAttribute('style', 'color:green');
}
if(field[6].innerHTML === 'o' && field[7].innerHTML === 'o' && field[8].innerHTML === 'o'){
    document.querySelector('.result').innerHTML = 'Second player wins'
    field[6].setAttribute('style', 'color:green');
    field[7].setAttribute('style', 'color:green');
    field[8].setAttribute('style', 'color:green');
}
}

let restart = document.getElementById("restart");
restart.addEventListener('click', () => {
    for(let i = 0; i<field.length;i++){
           field[i].innerHTML = '';
           field[i].removeAttribute('style');
        }
    document.querySelector('.result').innerHTML = '';
    count = 0;
});


