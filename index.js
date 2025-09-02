const btnEl = document.getElementById("btn")


const resultEl = document.getElementById("result");

function calculateAge(){
    const nameEl = document.getElementById("name")
const birthDayEl= document.getElementById("birthday");
    const birthDayValue = birthDayEl.value;
    const nameValue = nameEl.value.trim();

    if(birthDayValue=== "" || nameValue === ""){
        alert("Please enter Both your name and birthDay");
    }else{
        const age = getAge(birthDayValue);
        resultEl.innerHTML = `Hello <span class="username">${nameValue}</span> your Age is ${age} ${age <=1 ?"Year":"Years"} old`;
        birthDayEl.value = "";
        nameEl.value = "";
    }
}

function getAge(birthDayValue){
    const currentDate = new Date();
    const birthDayDate = new Date(birthDayValue);

    let age = currentDate.getFullYear() - birthDayDate.getFullYear();

    const month = currentDate.getMonth() - birthDayDate.getMonth();

    if(month <0 || (month ===0 && currentDate.getDate() < birthDayDate.getDate())){
        age --;
    }

    return age;
}

// Now Let's Listen when Button Clicked
btnEl.addEventListener("click",(calculateAge))


// Thank you Guys Remember to Subscribe like share and comment