function  resultReport( marks ) {
    if(!Array.isArray(marks)){
        return "Invalid";
    }
    let totalScore = 0;
    let pass = 0;
    let fail = 0;
    for(const mark of marks){
        totalScore += mark;
        if (mark >= 40){
            pass++;
        }
        else{
            fail++;
        }
        
    }
    let finalScore = Math.round(totalScore / marks.length);
    if(isNaN(finalScore)){
        finalScore = 0;
    }
    const result = {
        finalScore : finalScore,
        pass : pass,
        fail : fail
    };
    return result;
}
