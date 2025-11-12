var display = document.getElementById("display");
var startBtn = document.getElementById("start");
var stopBtn = document.getElementById("stop");
var resetBtn = document.getElementById("reset");
var lapBtn = document.getElementById("lap");
var lapList = document.getElementById("laps");

var hours = 0;
var minutes = 0;
var seconds = 0;

var timer = null;
var lapCount = 0; // count number of laps

function showTime(){
    var h = hours;
    var m = minutes;
    var s = seconds;

    if(h < 10) h = "0" + h;
    if(m < 10) m = "0" + m;
    if(s < 10) s = "0" + s;

    display.textContent = h + ":" + m + ":" + s;
}

function startTimer(){
    if(timer !== null) return;

    timer = setInterval(function(){
        seconds++;
        if(seconds === 60){
            seconds = 0;
            minutes++;
        }
        if(minutes === 60){
            minutes = 0;
            hours++;
        }
        showTime();
    }, 1000);
}

function stopTimer(){
    clearInterval(timer);
    timer = null;
}

function resetTimer(){
    clearInterval(timer);
    timer = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    lapCount = 0;
    lapList.textContent = "";
    showTime();
}

function lapTimer(){
    if(timer === null) return; // don't record lap if stopwatch is not running

    lapCount++;

    var h = hours;
    var m = minutes;
    var s = seconds;

    if(h < 10) h = "0" + h;
    if(m < 10) m = "0" + m;
    if(s < 10) s = "0" + s;

    var lapTime = h + ":" + m + ":" + s;

    var li = document.createElement("li");
    li.textContent = "Lap " + lapCount + ": " + lapTime;

    lapList.appendChild(li);
}
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", lapTimer);