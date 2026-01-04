 var nav=document.querySelector('nav');
 var had=document.querySelector('header');
 var slider = document.querySelector(".allfeatures");
 var left = document.querySelector("#left");
  var right = document.querySelector("#right");
function openfeatures() {
  var fullelem = document.querySelectorAll(".fullelem");
  var elem = document.querySelectorAll(".elem");
  var back = document.querySelectorAll(".fullelem .back");
  elem.forEach(function (elem) {
    elem.addEventListener("click", function () {
      had.style.visibility='hidden'
      nav.style.visibility='hidden'
      left.style.display='none'
      right.style.display='none'
      fullelem[elem.id].style.display = "block";
    });
  });
  back.forEach(function (elem) {
    elem.addEventListener("click", function () {
      left.style.display='block'
      had.style.visibility='visible'
        nav.style.visibility='visible'
      right.style.display='block'
      fullelem[elem.id].style.display = "none";
    });
  });
}
openfeatures();

function scroll() {
    right.addEventListener("click", () => {
    slider.scrollLeft += 300;
  });
  left.addEventListener("click", () => {
    slider.scrollLeft -= 300;
  });
}
scroll();

function todolist() {
  var currentTask = [];
  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task is empty");
  }
  function rendertask() {
    var alltask = document.querySelector(".alltask");
    var sum = "";
    currentTask.forEach(function (elem, idx) {
      sum += ` <div class="task">
                    <h5>${elem.task} <span class='${elem.imp}'>imp</span></h5>
                    <button id=${idx}>Mark as completed</button>
                </div>`;
    });
    alltask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(currentTask));
    var markCompletedBtn = document.querySelectorAll(".task button");
    markCompletedBtn.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        rendertask();
      });
    });
  }
  rendertask();

  let form = document.querySelector(".addtask form");
  let input = document.querySelector(".addtask form #task-input");
  let checkbox = document.querySelector(".addtask form #check");
  let textarea = document.querySelector(".addtask form textarea");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: input.value,
      detail: textarea.value,
      imp: checkbox.checked,
    });
    rendertask();
    input.value = "";
    textarea.value = "";
    checkbox.checked = false;
  });
}
todolist();

function dailyplanner(){
  var dayplandata=JSON.parse(localStorage.getItem('dayplandata'))||{}
var hour=Array.from({length:18},(elem,idx)=>{return `${6+idx}:00 ${7+idx}:00`});
var dayplanner=document.querySelector(".day-planner");

var whloledaysum='';
hour.forEach(function(elem,idx){
  var savedata=dayplandata[idx]||''
    whloledaysum+=`<div class='day-planner-time'>
    <p>${elem}</p>
    <input id=${idx} type='text' placeholder='...' value=${savedata}>
    </div>`
})
dayplanner.innerHTML=whloledaysum;
var dayPlannerInput=document.querySelectorAll(".day-planner input");
dayPlannerInput.forEach(function(elem){
   elem.addEventListener('input',function(){
      dayplandata[elem.id]=elem.value;
      localStorage.setItem('dayplandata',JSON.stringify(dayplandata));
   })
})

}
dailyplanner();


function motivational(){
var center=document.querySelector(".motivation-2 h1");
var author=document.querySelector(".motivation-3 h2");

 async function fetchquote(){
  let response=await fetch(`https://dummyjson.com/quotes/random`);
  let data=await response.json();
  center.innerHTML=data.quote;
  author.innerHTML=data.author;
}fetchquote()
}
motivational();


function pomodoro(){var issession=true;
var timerinterval;
var worksession=document.querySelector(".pomodoro-fullpage .work-session")
var startbtn=document.querySelector(".pomo-timer .start-timer")
var reset=document.querySelector(".pomo-timer .reset-timer")
var pause=document.querySelector(".pomo-timer .pause-timer")

var timer=document.querySelector(".pomo-timer h1")
var totalsec=1500;
function updatetime(){
    let minutes=Math.floor(totalsec/60);
    let sec=totalsec%60;
    timer.innerHTML=`${String(minutes).padStart('2','0')}:${String(sec).padStart('2','0')}`;
}
updatetime()


function start(){
  clearInterval(timerinterval)
  if(issession){
    timerinterval= setInterval(function(){
  if(totalsec>0){
      totalsec--;
    updatetime();
  }
  else{
    issession=false;
    clearInterval(timerinterval)
    timer.innerHTML='05:00';
    worksession.innerHTML='Break';
    worksession.style.backgroundColor='var(--blue)'
    totalsec=5*60
  }
  },1000)

  }
  else{
    timerinterval= setInterval(function(){
  if(totalsec>0){
      totalsec--;
    updatetime();
  }
  else{
    issession=true;
    clearInterval(timerinterval)
    timer.innerHTML='25:00'
    worksession.innerHTML='Work Session';
    worksession.style.backgroundColor='var(--green)'
    totalsec=25*60
  }
  },1000)
  }
 
}

function pausetimer(){
  clearInterval(timerinterval);
}
function resettimer(){
  clearInterval(timerinterval);
  totalsec=25*60;
  updatetime()
}
reset.addEventListener('click',resettimer);
pause.addEventListener('click',pausetimer);
startbtn.addEventListener('click',start);
}
pomodoro();

function wheatherfunctionality(){
  var data=null;
var header1h2=document.querySelector('.header1 h2');
var header1h1=document.querySelector('.header1 h1');
var header2h2=document.querySelector('.header2 h2');
var header2h4=document.querySelector('.header2 h4');
var Precipitation=document.querySelector('.header2 .Precipitation');
var humidity=document.querySelector('.header2 .humidity');
var Wind=document.querySelector('.header2 .Wind');
console.log(Wind);
var city='kerla'
var apikey='6cd38ed681964c7fa8a105259252812';



async function wheatherapicall(){
  var response= await fetch(`http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`);
 data=await response.json();
 console.log(await data);

 Precipitation.innerHTML=`Precipitation:${data.current.precip_in}%`;
 Wind.innerHTML=`Wind : ${data.current.wind_kph} Km/h`
 humidity.innerHTML=`Humidity : ${data.current.humidity}%`
  header2h2.innerHTML=`${data.current.temp_c}°C`;
  header2h4.innerHTML=`${data.current.condition.text}`
}
wheatherapicall()
function timeDate(){
  let months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

   var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
   var date=new Date();
   var hour=date.getHours();
   var min=date.getMinutes();
   var Sec=date.getSeconds();
   var exactday=days[date.getDay()];
   
header1h2.innerHTML=`${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}`
header1h1.innerHTML=`${exactday}, ${String(hour-12).padStart("2","0")}:${String(min).padStart("2","0")}:${String(Sec).padStart("2","0")} ${date.getHours()>12 ?'pm':'am'}`;
}
setInterval(()=>{
  timeDate();
},1000)
}
wheatherfunctionality();



function changetheme(){
  var change=document.querySelector('.theme')
var rootElement=document.documentElement;
var flag=0;
change.addEventListener('click',function(){
   if (flag == 0) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#222831')
            rootElement.style.setProperty('--tri1', '#948979')
            rootElement.style.setProperty('--tri2', '#393E46')
            flag = 1
        } else if (flag == 1) {
            rootElement.style.setProperty('--pri', '#F1EFEC')
            rootElement.style.setProperty('--sec', '#030303')
            rootElement.style.setProperty('--tri1', '#D4C9BE')
            rootElement.style.setProperty('--tri2', '#123458')
            flag = 2
        } else if (flag == 2) {
            rootElement.style.setProperty('--pri', '#F8F4E1')
            rootElement.style.setProperty('--sec', '#381c0a')
            rootElement.style.setProperty('--tri1', '#FEBA17')
            rootElement.style.setProperty('--tri2', '#74512D')
            flag = 0
        }
})


}
changetheme();