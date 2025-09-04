let TimerDisplay = document.querySelector('.TimerDisplay');
let StopBtn = document.getElementById('StopBtn');
let StartBtn = document.getElementById('StartBtn');
let ResetBtn = document.getElementById('ResetBtn');

let msec = 0o0;
let secs = 0o0;
let mins = 0o0;

let timerId = null;

StartBtn.addEventListener('click', function(){
    if(timerId !== null) {
        clearInterval(timerId);
    }
    timerId = setInterval(startTimer, 10);
});

StopBtn.addEventListener('click', function(){
    clearInterval(timerId);
});

ResetBtn.addEventListener('click', function(){
    clearInterval(timerId);
    TimerDisplay.innerHTML = `00 : 00 : 00`
    msec = secs = mins = 0o0;
});

function startTimer(){
    msec++;
    if(msec == 100){
        msec = 0;
        secs++;
        if(secs == 60) {
            secs = 0;
            mins++;
        }
    }
    let msecString = msec <10 ? `0${msec}` : msec;
    let secsString = secs <10 ? `0${secs}` : secs;
    let minsString = mins <10 ? `0${mins}` : mins;

    TimerDisplay.innerHTML = `${minsString} : ${secsString} : ${msecString}`;

}