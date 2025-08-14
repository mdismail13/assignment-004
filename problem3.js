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