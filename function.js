document.addEventListener("DOMContentLoaded", () =>{
	console.log("ehehe");
})

/* ------------------------------------------------------------- */

let work = 1 * 60;
let shortBreak = 0.5 * 60;
let longbreak = 1.5 * 60;
let remainingTime = work;
let completedShortBreaks = 0;
let isWorkPhase = true;
let isLongBreak = false;
let maxShortBreaks = 3;
let interval = null;


const roundsDisplay = document.getElementById("rounds");
const timer = document.getElementById("timer");
//
const border = document.querySelector(".timer-circle");

function updateTimer() {
	const minutes = Math.floor(remainingTime / 60);
	const seconds = remainingTime % 60;

	timer.textContent =
		String(minutes).padStart(2, "0") + ":" + 
		String(seconds).padStart(2, "0");
//
	const phaseDuration = isWorkPhase
		? work
		: isLongBreak ? longbreak : shortBreak;
	const progress = ((phaseDuration - remainingTime) / phaseDuration) * 100;
	border.style.setProperty("--progress", `${progress}%`);
	//
}

function updateRounds() {
	let breaksToShow = completedShortBreaks;

	if (isLongBreak){
		breaksToShow = maxShortBreaks;
	} else if (!isWorkPhase) {
		breaksToShow++;
	}
	roundsDisplay.textContent = `${breaksToShow}/${maxShortBreaks}`;
}

function startTimer() {

	if (interval !== null) return;

	interval = setInterval(() =>{
		remainingTime--;
		if (remainingTime <= 0){
			updateWork();
		}
		updateTimer();
	}, 1000);
}

function pauseTimer(){
	clearInterval(interval);
	interval = null;
}

function resetTimer() {
	pauseTimer();

	isWorkPhase = true;
	isLongBreak = false;
	completedShortBreaks = 0;
	remainingTime = work;
	
	updateTimer();
	updateRounds();
}

function updateWork() {
	const workEnded = isWorkPhase;

	if (workEnded) {
		isLongBreak = completedShortBreaks >= maxShortBreaks;
		remainingTime = isLongBreak ? longbreak : shortBreak;
		isWorkPhase = false;
	} else {
		if (isLongBreak) {
			completedShortBreaks = 0;
		} else {
			completedShortBreaks++;
		}
		
		isLongBreak = false;
		remainingTime = work;
		isWorkPhase = true;
	}
	updateTimer();
	updateRounds();
	
	if (workEnded) {
        alert(isLongBreak
            ? "Work is over. Long break starts now."
            : "Work is over. Break time starts now.");
    } else {
        alert("Break is over. Work time starts now.");
    }
}

document.getElementById("btn-Start")
	.addEventListener("click", startTimer);

document.getElementById("btn-Pause")
	.addEventListener("click", pauseTimer);

document.getElementById("btn-Reset")
	.addEventListener("click", resetTimer);

updateTimer();
updateRounds();



/* user interactions */

const form1 = document.forms["form-times-1"];
const form2 = document.forms["form-times-2"];

let editing = false;

let workUser;
let breakUser;
let longBreakUser;

document.getElementById("btn-Edit").addEventListener('click', () => {

	const inputsForm = [
		...form1.querySelectorAll("input"), 
		...form2.querySelectorAll("input")
	];

	if(!editing) {

		inputsForm.forEach((input) => {
			input.disabled = false;
		})
		
		document.getElementById("btn-Edit").innerText = "Save changes"

		editing = true;

		

	} else {

		const form1Data = new FormData(form1);
		const form2Data = new FormData(form2);

		const values1 = [...form1Data.values()];
		const values2 = [...form2Data.values()];

		workUser = values1[0];
		breakUser = values1[1];
		longBreakUser = values2[0];

		inputsForm.forEach((input) => {
			input.readOnly = true;
		})

		document.getElementById("btn-Edit").innerText = "Edit times"

		editing = false;
		
	}
})