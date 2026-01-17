check.addEventListener ('click', ()=>{
    // alert('working!')
    if (jambScore.value == '') {
        alert('enter your score')
    }else if (jambScore.value >= 280 && jambScore.value <=400 && courseCode.value == medicine.value){
        eligibility.innerHTML = 'You are eligible for medicine'
    }else if (jambScore.value >= 250 && jambScore.value <= 280 && courseCode.value == engineer.value){
        eligibility.innerHTML = 'You are eligible for engineering'
    }else if (jambScore.value >= 220 && jambScore.value <= 250 && courseCode.value == science.value){
        eligibility.innerHTML = 'You are eligible for science'
    }else if (jambScore.value >= 200 && jambScore.value <= 220 && courseCode.value == art.value){
        eligibility.innerHTML = 'You are eligible for art'
    }
})