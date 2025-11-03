const startbuttonselector = '.button__start';
const stopbuttonselector = '.button__stop';
const hoursinputselector = '#hours'
const minutesinputselector = '#minutes'
const sekondsinputselector = '#seconds'
const hoursinput = document.querySelector(hoursinputselector);
const minutesinput = document.querySelector(minutesinputselector);
const sekondsinput = document.querySelector(sekondsinputselector);
const stopButton = document.querySelector(stopbuttonselector);
const startButton = document.querySelector(startbuttonselector);
const ds = 1;
let iid;
let remainingtime;
let hours;
let minute;
let sekonds;

function startTimer(event){
    event.preventDefault()
    hours = parseInt(hoursinput.value)
    minutes = parseInt(minutesinput.value)
    sekonds = parseInt(sekondsinput.value)
    remainingtime = hours * 3600 + minutes * 60 + sekonds
    iid = setInterval(updateTimer,ds * 1000)
    document.documentElement.requestFullscreen()
    hideElement(startButton);
    showElement(stopButton);
}
function updateTimer (){
    if(remainingtime > 0){
        remainingtime--
        hours = Math.floor(remainingtime / 3600)
        minutes = Math.floor(remainingtime % 3600 / 60)
        sekonds = remainingtime % 60
        hoursinput.value = hours.toString().padStart(2,'0');
        minutesinput.value = minutes.toString().padStart(2,'0');
        sekondsinput.value = sekonds.toString().padStart(2,'0');

    }else{
        stopTimer()
    }
}
function stopTimer(){
    clearInterval(iid)
    hideElement(stopButton);
    setTimeout(() => {
        document.exitFullscreen()
        showElement(startButton);

    },1000)
}
function hideElement(element){
    element.classList.add('hide')
}
function showElement (element){
    element.classList.remove('hide')
}
startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);