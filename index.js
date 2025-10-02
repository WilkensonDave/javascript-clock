"use strict"


function myClock(){

    const now = new Date();

    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const nb_secondeg = ((seconds / 60) * 360) + 90;
    const nb_minutesdeg = ((minutes / 60) * 360) + 90;
    const nb_hoursdeg = ((hours / 12) * 360) + 90;

    document.getElementById("hour-hand").style.transform = `rotate(${nb_hoursdeg}deg)`;
    document.getElementById("second-hand").style.transform = `rotate(${nb_secondeg}deg)`;
    document.getElementById("minute-hand").style.transform = `rotate(${nb_minutesdeg}deg)`;
    
}

setInterval(myClock, 1000);
myClock();