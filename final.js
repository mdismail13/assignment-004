// Problem - 01
function totalFine( fare ) {
    if(typeof fare !== "number" || fare <= 0){
        return "Invalid";
    }
    const fine = fare + fare * 20 / 100 + 30;
    return fine;
}


// // Problem - 02
function  onlyCharacter( str ) {
    if(typeof str !== "string"){
        return "Invalid";
    }
    let freshStr = "";
    for(const char of str){
        if(char !== " "){
            freshStr = freshStr + char;
        }
    }
    freshStr = freshStr.toUpperCase();
    return freshStr;
}

// Problem - 03
function  bestTeam( player1, player2 ) {
    if(
        typeof player1 !== "object"
        || Array.isArray(player1)
        || player1 === null
        || typeof player2 !== "object"
        || Array.isArray(player2)
        || player2 === null
    )
        {
        return "Invalid";
    }
    const team1 = player1.foul + player1.cardY + player1.cardR;
    const team2 = player2.foul + player2.cardY + player2.cardR;
    if(team1 > team2){
        return player2.name;
    }
    else if(team1 < team2){
        return player1.name;
    }
    return "Tie";
}


// Problem - 04
function isSame(arr1, arr2) {
    if(!Array.isArray(arr1) || !Array.isArray(arr2)){
        return "Invalid";
    }
    if(arr1.length !== arr2.length){
        return false;
    }
    for(let i = 0 ; i < arr1.length ; i++){
        if(arr1[i] !== arr2[i]){
            return false;
        }
    }
    return true;
}


// Problem - 05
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