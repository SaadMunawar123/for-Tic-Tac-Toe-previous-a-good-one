

function equality1(array1 , array2){

    if(array1.length !== array2.length){
        return false;
    }

    for(let i = 0 ; i < array1.length ; i++){
        if(array1[i] !== array2[i]){
            return false;
        }
    }

    return true;

}

let all = [[
    'X', 'X', 'X',
    'X', 'X', 'O',
    'O', 'O', 'O'
  ]
  , [
    'O', 'X', 'X',
    'X', 'X', 'X',
    'O', 'O', 'O'
  ]
  , [
    'X', 'O', 'X',
    'X', 'X', 'X',
    'O', 'O', 'O'
  ]
  , [
    'X', 'X', 'O',
    'X', 'X', 'X',
    'O', 'O', 'O'
  ]
  , [
    'X', 'X', 'X',
    'O', 'X', 'X',
    'O', 'O', 'O'
  ]
  , [
    'X', 'X', 'X',
    'X', 'O', 'X',
    'O', 'O', 'O'
  ]
  , [
    'O', 'X', 'X',
    'X', 'O', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'O', 'X',
    'X', 'O', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'X', 'O',
    'X', 'O', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'X', 'X',
    'O', 'O', 'X',
    'X', 'O', 'O'
  ]
  , [
    'O', 'X', 'X',
    'O', 'X', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'O', 'X',
    'O', 'X', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'X', 'O',
    'O', 'X', 'X',
    'X', 'O', 'O'
  ]
  , [
    'O', 'X', 'O',
    'X', 'X', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'O', 'O',
    'X', 'X', 'X',
    'X', 'O', 'O'
  ]
  , [
    'O', 'O', 'X',
    'X', 'X', 'X',
    'X', 'O', 'O'
  ]
  , [
    'X', 'X', 'X',
    'X', 'O', 'O',
    'X', 'O', 'O'
  ]
  , [
    'O', 'X', 'X',
    'X', 'X', 'O',
    'X', 'O', 'O'
  ]
  , [
    'X', 'O', 'X',
    'X', 'X', 'O',
    'X', 'O', 'O'
  ]
  , [
    'X', 'X', 'O',
    'X', 'X', 'O',
    'X', 'O', 'O'
  ]
  , [
    'X', 'X', 'X',
    'O', 'X', 'O',
    'X', 'O', 'O'
  ]
  , [
    'X', 'O', 'X',
    'X', 'X', 'O',
    'O', 'X', 'O'
  ]
  , [
    'O', 'X', 'X',
    'X', 'X', 'O',
    'O', 'X', 'O'
  ]
  , [
    'X', 'X', 'O',
    'X', 'X', 'O',
    'O', 'X', 'O'
  ]
  , [
    'X', 'X', 'X',
    'O', 'X', 'O',
    'O', 'X', 'O'
  ]
  , [
    'X', 'X', 'X',
    'X', 'O', 'O',
    'O', 'X', 'O'
  ]
  , [
    'O', 'O', 'X',
    'X', 'X', 'X',
    'O', 'X', 'O'
  ]
  , [
    'X', 'O', 'O',
    'X', 'X', 'X',
    'O', 'X', 'O'
  ]
  , [
    'O', 'X', 'O',
    'X', 'X', 'X',
    'O', 'X', 'O'
  ]
  , [
    'O', 'X', 'X',
    'O', 'X', 'X',
    'O', 'X', 'O'
  ]
  , [
    'X', 'O', 'X',
    'O', 'X', 'X',
    'O', 'X', 'O'
  ]
  , [
    'X', 'X', 'O',
    'O', 'X', 'X',
    'O', 'X', 'O'
  ]
  , [
    'X', 'X', 'X',
    'O', 'O', 'X',
    'O', 'X', 'O'
  ]
  , [
    'O', 'X', 'X',
    'X', 'O', 'X',
    'O', 'X', 'O'
  ]
  , [
    'X', 'O', 'X',
    'X', 'O', 'X',
    'O', 'X', 'O'
  ]
  , [
    'X', 'X', 'O',
    'X', 'O', 'X',
    'O', 'X', 'O'
  ]
  , [
    'O', 'X', 'O',
    'X', 'O', 'X',
    'X', 'X', 'O'
  ]
  , [
    'X', 'O', 'O',
    'X', 'O', 'X',
    'X', 'X', 'O'
  ]
  , [
    'O', 'O', 'X',
    'X', 'O', 'X',
    'X', 'X', 'O'
  ]
  , [
    'X', 'X', 'O',
    'O', 'O', 'X',
    'X', 'X', 'O'
  ]
  , [
    'O', 'X', 'X',
    'O', 'O', 'X',
    'X', 'X', 'O'
  ]
  , [
    'X', 'O', 'X',
    'O', 'O', 'X',
    'X', 'X', 'O'
  ]
  , [
    'O', 'O', 'X',
    'O', 'X', 'X',
    'X', 'X', 'O'
  ]
  , [
    'X', 'O', 'O',
    'O', 'X', 'X',
    'X', 'X', 'O'
  ]
  , [
    'O', 'X', 'O',
    'O', 'X', 'X',
    'X', 'X', 'O'
  ]
  , [
    'O', 'O', 'O',
    'X', 'X', 'X',
    'X', 'X', 'O'
  ]
  , [
    'X', 'X', 'O',
    'X', 'O', 'O',
    'X', 'X', 'O'
  ]
  , [
    'O', 'X', 'X',
    'X', 'O', 'O',
    'X', 'X', 'O'
  ]
  , [
    'X', 'O', 'X',
    'X', 'O', 'O',
    'X', 'X', 'O'
  ]
  , [
    'X', 'X', 'X',
    'O', 'O', 'O',
    'X', 'X', 'O'
  ]
  , [
    'O', 'O', 'X',
    'X', 'X', 'O',
    'X', 'X', 'O'
  ]
  , [
    'X', 'O', 'O',
    'X', 'X', 'O',
    'X', 'X', 'O'
  ]
  , [
    'O', 'X', 'O',
    'X', 'X', 'O',
    'X', 'X', 'O'
  ]
  , [
    'O', 'X', 'X',
    'O', 'X', 'O',
    'X', 'X', 'O'
  ]
  , [
    'X', 'O', 'X',
    'O', 'X', 'O',
    'X', 'X', 'O'
  ]
  , [
    'X', 'X', 'O',
    'O', 'X', 'O',
    'X', 'X', 'O'
  ]
  , [
    'O', 'O', 'O',
    'X', 'X', 'X',
    'X', 'O', 'X'
  ]
  , [
    'X', 'O', 'O',
    'O', 'X', 'X',
    'X', 'O', 'X'
  ]
  , [
    'O', 'X', 'O',
    'O', 'X', 'X',
    'X', 'O', 'X'
  ]
  , [
    'O', 'O', 'X',
    'O', 'X', 'X',
    'X', 'O', 'X'
  ]
  , [
    'X', 'O', 'X',
    'O', 'O', 'X',
    'X', 'O', 'X'
  ]
  , [
    'O', 'X', 'X',
    'O', 'O', 'X',
    'X', 'O', 'X'
  ]
  , [
    'X', 'X', 'O',
    'O', 'O', 'X',
    'X', 'O', 'X'
  ]
  , [
    'O', 'O', 'X',
    'X', 'O', 'X',
    'X', 'O', 'X'
  ]
  , [
    'X', 'O', 'O',
    'X', 'O', 'X',
    'X', 'O', 'X'
  ]
  , [
    'O', 'X', 'O',
    'X', 'O', 'X',
    'X', 'O', 'X'
  ]
  , [
    'O', 'X', 'O',
    'X', 'X', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'O', 'O',
    'X', 'X', 'O',
    'X', 'O', 'X'
  ]
  , [
    'O', 'O', 'X',
    'X', 'X', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'X', 'O',
    'O', 'X', 'O',
    'X', 'O', 'X'
  ]
  , [
    'O', 'X', 'X',
    'O', 'X', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'O', 'X',
    'O', 'X', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'X', 'O',
    'X', 'O', 'O',
    'X', 'O', 'X'
  ]
  , [
    'O', 'X', 'X',
    'X', 'O', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'O', 'X',
    'X', 'O', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'X', 'X',
    'O', 'O', 'O',
    'X', 'O', 'X'
  ]
  , [
    'X', 'X', 'X',
    'O', 'O', 'X',
    'O', 'O', 'X'
  ]
  , [
    'O', 'X', 'X',
    'X', 'O', 'X',
    'O', 'O', 'X'
  ]
  , [
    'X', 'O', 'X',
    'X', 'O', 'X',
    'O', 'O', 'X'
  ]
  , [
    'X', 'X', 'O',
    'X', 'O', 'X',
    'O', 'O', 'X'
  ]
  , [
    'O', 'X', 'O',
    'X', 'X', 'X',
    'O', 'O', 'X'
  ]
  , [
    'X', 'O', 'O',
    'X', 'X', 'X',
    'O', 'O', 'X'
  ]
  , [
    'O', 'O', 'X',
    'X', 'X', 'X',
    'O', 'O', 'X'
  ]
  , [
    'X', 'X', 'O',
    'O', 'X', 'X',
    'O', 'O', 'X'
  ]
  , [
    'O', 'X', 'X',
    'O', 'X', 'X',
    'O', 'O', 'X'
  ]
  , [
    'X', 'O', 'X',
    'O', 'X', 'X',
    'O', 'O', 'X'
  ]
  , [
    'X', 'X', 'X',
    'O', 'X', 'O',
    'O', 'O', 'X'
  ]
  , [
    'O', 'X', 'X',
    'X', 'X', 'O',
    'O', 'O', 'X'
  ]
  , [
    'X', 'O', 'X',
    'X', 'X', 'O',
    'O', 'O', 'X'
  ]
  , [
    'X', 'X', 'O',
    'X', 'X', 'O',
    'O', 'O', 'X'
  ]
  , [
    'X', 'X', 'X',
    'X', 'O', 'O',
    'O', 'O', 'X'
  ]
  , [
    'O', 'O', 'O',
    'X', 'X', 'X',
    'O', 'X', 'X'
  ]
  , [
    'X', 'O', 'O',
    'O', 'X', 'X',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'O',
    'O', 'X', 'X',
    'O', 'X', 'X'
  ]
  , [
    'O', 'O', 'X',
    'O', 'X', 'X',
    'O', 'X', 'X'
  ]
  , [
    'X', 'O', 'X',
    'O', 'O', 'X',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'X',
    'O', 'O', 'X',
    'O', 'X', 'X'
  ]
  , [
    'X', 'X', 'O',
    'O', 'O', 'X',
    'O', 'X', 'X'
  ]
  , [
    'O', 'O', 'X',
    'X', 'O', 'X',
    'O', 'X', 'X'
  ]
  , [
    'X', 'O', 'O',
    'X', 'O', 'X',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'O',
    'X', 'O', 'X',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'O',
    'X', 'X', 'O',
    'O', 'X', 'X'
  ]
  , [
    'X', 'O', 'O',
    'X', 'X', 'O',
    'O', 'X', 'X'
  ]
  , [
    'O', 'O', 'X',
    'X', 'X', 'O',
    'O', 'X', 'X'
  ]
  , [
    'X', 'X', 'O',
    'O', 'X', 'O',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'X',
    'O', 'X', 'O',
    'O', 'X', 'X'
  ]
  , [
    'X', 'O', 'X',
    'O', 'X', 'O',
    'O', 'X', 'X'
  ]
  , [
    'X', 'X', 'O',
    'X', 'O', 'O',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'X',
    'X', 'O', 'O',
    'O', 'X', 'X'
  ]
  , [
    'X', 'O', 'X',
    'X', 'O', 'O',
    'O', 'X', 'X'
  ]
  , [
    'X', 'X', 'X',
    'O', 'O', 'O',
    'O', 'X', 'X'
  ]
  , [
    'O', 'X', 'O',
    'O', 'X', 'O',
    'X', 'X', 'X'
  ]
  , [
    'X', 'O', 'O',
    'O', 'X', 'O',
    'X', 'X', 'X'
  ]
  , [
    'O', 'O', 'X',
    'O', 'X', 'O',
    'X', 'X', 'X'
  ]
  , [
    'O', 'O', 'O',
    'X', 'X', 'O',
    'X', 'X', 'X'
  ]
  , [
    'X', 'O', 'O',
    'X', 'O', 'O',
    'X', 'X', 'X'
  ]
  , [
    'O', 'X', 'O',
    'X', 'O', 'O',
    'X', 'X', 'X'
  ]
  , [
    'O', 'O', 'X',
    'X', 'O', 'O',
    'X', 'X', 'X'
  ]
  , [
    'X', 'O', 'X',
    'O', 'O', 'O',
    'X', 'X', 'X'
  ]
  , [
    'O', 'X', 'X',
    'O', 'O', 'O',
    'X', 'X', 'X'
  ]
  , [
    'X', 'X', 'O',
    'O', 'O', 'O',
    'X', 'X', 'X'
  ]
  , [
    'O', 'X', 'O',
    'O', 'O', 'X',
    'X', 'X', 'X'
  ]
  , [
    'X', 'O', 'O',
    'O', 'O', 'X',
    'X', 'X', 'X'
  ]
  , [
    'O', 'O', 'X',
    'O', 'O', 'X',
    'X', 'X', 'X'
  ]
  , [
    'O', 'O', 'O',
    'X', 'O', 'X',
    'X', 'X', 'X'
  ]
  , [
    'O', 'O', 'O',
    'O', 'X', 'X',
    'X', 'X', 'X'
  ]];

function toDo(){

    let theArray = [];

    let indexes = [];
    let theValues = [];

    for(let i = 0 ; i < 9 ; i++){

        let present = array[i];

        if(present === 'X' || present === 'O'){

            indexes.push(i);

            theValues.push(present);
        }
    }


   toSort();

    function toSort(){

        for(let j = 0 ; j < all.length ; j++){

            let presentFull = all[j];

            let toCheck = [];
            for(let k = 0 ; k < indexes.length ; k++){

                if(presentFull[indexes[k]] === array[indexes[k]]){

                    toCheck.push(presentFull[indexes[k]]);
                }
            }

            let equals = equality1(toCheck , theValues);

            if(equals === true){

                theArray.push(all[j]);
            }
        }


        let winOArray = [];
        let drawArray = [];

        for(let i = 0 ; i < all.length ; i++){

          let w = win(all[i]);

          if(w[0] === 'O'){

            winOArray.push(all[i]);
          }else if(w === 'draw'){

            drawArray.push(all[i]);
          }
        }

        let max = [];

        if(array[4] === null){

          array[4] = 'O';

          document.getElementById(4).innerHTML = 'O';

          return;
        }
        
        for(let i = 0 ; i < array.length ; i++){

          let table = Array.from(array);

          if(table[i] === null){

            table[i] = 'O';

            let w = win(table);

            if(w !== undefined){

              if(w[0] === 'O'){

                array[i] = 'O';
  
                document.getElementById(i).innerHTML = 'O';
  
                return;
              }
            }
          }
        }

        for(let i = 0 ; i < array.length ; i++){

          let table = Array.from(array);

          if(table[i] === null){

            table[i] = 'X';

            let w = win(table);

            if(w !== undefined){

              if(w[0] === 'X'){

                array[i] = 'O';
  
                document.getElementById(i).innerHTML = 'O';
  
                return;
              }
            }
          }
        }

  
        for(let i = 0 ; i < winOArray.length ; i++){

          let w = win(winOArray[i]);

          if(w[0] === 'O' && w[1] === 1){

            max.push(winOArray[i]);
          }
        }

        for(let i = 0 ; i < max.length ; i++){

          let presentMax = max[i];

          for(let j = 0 ; j < presentMax.length ; j++){

            
            if(presentMax[j] === 'O'){
  
              if(array[j] === null){
  
                array[j] = 'O';
  
                document.getElementById(j).innerHTML = 'O';
  
                return;
              }else{
  
                continue;
              }
            }
          }
        }

        for(let i = 0 ; i < drawArray.length ; i++){

          let presentDraw = drawArray[i];

          let table = Array.from(array);

          for(let j = 0 ; j < presentDraw.length ; j++){

            if(presentDraw[j] === 'O'){

              if(table[j] === null){

                table[j] = 'O';

                array[j] = 'O';

                document.getElementById(j).innerHTML = 'O';

                return;
              }
            }
          }
        }
    }
}

function win(array){

    let Xwins = 0;
    let Owins = 0;

    let winPairs = [[0,1,2],[0,3,6],[3,4,5],[6,7,8],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

    for(let i = 0 ; i < winPairs.length ; i++){

        let presentWinPair = winPairs[i];

        if(array[presentWinPair[0]] !== null && array[presentWinPair[0]] === array[presentWinPair[1]] && array[presentWinPair[1]] === array[presentWinPair[2]]){

            if(array[presentWinPair[0]] === "X"){

                Xwins++;
            }else{

                Owins++;
            }
        }
    }

    if(Xwins > 0 && Owins === 0){

        return ['X',Xwins];
    }else if(Owins > 0 && Xwins === 0){

        return ['O',Owins];
    }else{
        
        if(
            (array[0] != null && array[1] != null && array[2] != null && array[3] != null && array[4] != null && array[5] != null && array[6] != null && array[7] != null && array[8] != null)
        ){

            return "draw";
        }
    }
}


let array = [null, null, null, null, null, null, null, null, null];

let yes = 1;
let player = 'O';
function check(element){

    let elementId = element.id;

    if(element.textContent === ''){

        if(yes === 0){

          if(player === 'O'){

            player = 'X';
          }else{

            player = 'O';
          }
        }else{

          player = 'X';
        }
        element.textContent = player;

        array[elementId] = player;

        let w = win(array);

        if(w !== undefined){

            if(w[0] === 'X'){

                document.write('X wins');
                console.log(w);
            }else if(w[0] === 'O'){

                document.write('O wins');
                console.log(w);
            }else if(w === 'draw'){

                document.write('draw');
            }
        }

        if(yes === 0 || yes === 1){

          toDo();

          let w = win(array);

          if(w !== undefined){

            if(w[0] === 'X'){

                document.write('X wins');
                console.log(w);
            }else if(w[0] === 'O'){

                document.write('O wins');
                console.log(w);
            }else if(w === 'draw'){

                document.write('draw');
            }
        }
        }
    }
}
