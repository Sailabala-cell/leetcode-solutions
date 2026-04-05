/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function(moves) {

var calc_moves= moves.split("")
let x = 0
let y = 0

calc_moves.forEach(myfunction) 
function myfunction(item, index, arr){
    if (item == 'U'){
        y += 10
    }else if(item =='D'){
        y -= 10
    }else if(item == 'R'){
        x += 10
    }else if(item =='L'){
        x -=10
    }

}
if (x == 0 && y == 0){
    return true
}else{
    return false
}

};

moves= "UD"

judgeCircle(moves)