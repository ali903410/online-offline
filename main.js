let title =document.querySelector('.title');
let ul =document.querySelector('ul');
let reload =document.querySelector('.reload');


window.onload = function(){
    if(window.navigator.onLine){
        online()
    }else{
        offline()
    }
}

window.addEventListener("online", function(){
    online()
});

window.addEventListener("offline", function(){
    offline()
});


reload.onclick = function(){
    window.location.reload();
}

function online(){
    title.innerHTML = 'online now';
    title.style.color = 'green';
    ul.classList.add('head');
    reload.classList.add('head');
}

function offline(){
    title.innerHTML = 'offline now';
    title.style.color = '#666';
    ul.classList.remove('head');
    reload.classList.remove('head');

}