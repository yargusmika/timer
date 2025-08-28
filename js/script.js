let button = document.getElementById("start_timer");
let button_pause = document.getElementById("pause_timer");
let button_stop = document.getElementById("stop_music");
let time_element = document.getElementById("time_obj");

let h = document.getElementById("h")
let m = document.getElementById("m")
let s = document.getElementById("s")


let subtract_seconds = (time, seconds) => {
  const ms = time.getTime();
  const ms2 = ms - seconds * 1000;
  const time2 = new Date(ms2);

  return time2;
};

let working = false;
let pause = false;
let timerInterval = null;
let tmp_time = null;

// Музыка в конце
let audio = new Audio('music/2-electropop-house-shimmer-long-101soundboards.mp3');


button.addEventListener("click", () => {
    if (working) {
        button.innerHTML  = "Старт";
        working = false;
        tmp_time = null;
        button_pause_active_remove();
        clearInterval(timerInterval);
        return;
    }
    console.log("Новый таймер запущен");
    working = true;
    pause   = false;
    button_pause_active_active()

    // Инициализируем время
    let time = new Date();
    console.log(time);

    if (!h.value) 
        h.value = 0
    if (!m.value) 
        m.value = 0
    if (!s.value) 
        s.value = 0

    time.setHours(  parseInt(h.value) || 0);
    time.setMinutes(parseInt(m.value) || 0);
    time.setSeconds(parseInt(s.value) || 0);
    tmp_time = time;
    time_element.textContent = timer_to_string(tmp_time);
    button.innerHTML  = "Стоп";
        
    clearInterval(timerInterval);

    timerInterval = setInterval(function() {
        console.log("working alway working...")
            if (!pause && working) {
                // console.log("Текущее время:", tmp_time);
                
                time_element.textContent = timer_to_string(tmp_time);
                
                if (finished(tmp_time)) {
                    console.log("Timer finished!");
                    start_sound();
                    timer_stop()
                    return;
                }

                // Уменьшаем время на 1 секунду
                tmp_time = subtract_seconds(tmp_time, 1);
            }
            
        }, 1000);
});

button_pause.addEventListener("click", () => {
    if (working) {
        button_pause_pause()
    }
});


function button_pause_active_remove() {
    button_pause.classList.add('button_disable')
}
function button_pause_active_active() {
    button_pause.classList.remove('button_disable')
}

function button_pause_pause() {
    pause = !pause;
    button_pause.classList.toggle('button_red')
}


function start_sound() {
    audio.play();
}

function timer_to_string(timer) {
    Hour    = timer.getHours();
    Minutes = timer.getMinutes();
    Seconds = timer.getSeconds();

    Hour    = (Hour    < 10) ? '0' + Hour    : Hour;
    Minutes = (Minutes < 10) ? '0' + Minutes : Minutes;
    Seconds = (Seconds < 10) ? '0' + Seconds : Seconds;

    return Hour + ':' + Minutes + ':' + Seconds;
}

function finished(timer) {
    let h = timer.getHours();
    let m = timer.getMinutes();
    let s = timer.getSeconds();

    if (h == 0 && m == 0 && s == 0) {
        return true;
    }
    return false;
}

function timer_stop() {
    button.innerHTML  = "Старт";
    working = false;
    tmp_time = null;
    button_pause_active_remove();
    clearInterval(timerInterval);
    all_opacity_toggle();
    // button_stop.classList.toggle()
}



function all_opacity_toggle() {
    document.getElementById('body').classList.toggle("all_opacity_down");
    button_stop.classList.toggle("active")
}



button_stop.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.pause();
    all_opacity_toggle();
})