var inputs = document.querySelectorAll('input');
let i = 0, j = 0;
inputs.forEach(input => {
    if (j === 9) { i++; j = 0 }
    input.id = `${i}${j++}`;
});

function reset() {
    inputs.forEach(input => {
        input.value = '';
        input.classList.remove('freeze');
    });
}
function solve() {

    let arr = [], boolArr=[];
    let temp = [], boolTemp=[];
    let i = 0;

    inputs.forEach((input) => {
        if (i++ === 9) {
            i = 1;
            arr.push(temp);
            boolArr.push(boolTemp);
            temp = [];
            boolTemp=[];
        }
        if (input.value != '') {
            input.classList.add('freeze');
            temp.push(parseInt(input.value));
            boolTemp.push(true);
        }
        else{
            temp.push(0);
            boolTemp.push(false);
        }    
    });

    arr.push(temp);
    boolArr.push(boolTemp);

    
    console.log(boolArr);

    function suduko() {

        let r = 0, c = 0, goBack=false, goFront=false, incre=true;

        function timeSuduko() {

            if(r<0 || r>8) return;

            if(incre) notSet();
            else if(goFront) goFront1();
            else if(goBack) goBack1();

            function notSet(){
                if(boolArr[r][c]){
                    if(!goBack && !goFront) goFront=true;
                    incre=false;
                    return;
                }

                arr[r][c]++;
                document.getElementById(`${r}${c}`).value=arr[r][c];

                if(arr[r][c]>9){
                    goBack=true;
                    goFront=false;
                    incre=false;
                    arr[r][c]=0;
                }
                else if(isSafe(arr[r][c])){
                    goBack=false;
                    goFront=true;
                    incre=false;
                }
                else{
                    incre=true;
                    goBack=false;
                    goFront=false;
                }

            }

            function goBack1(){
                if(!boolArr[r][c])document.getElementById(`${r}${c}`).value='';
                incre=true;
                c--;
                if(c<0){
                    c=8; r--;
                }
            }

            function goFront1(){
                incre=true;
                c++;
                if(c>8){
                    c=0; r++;
                }
            }


            function isSafe(ele){
                // 3X3
                let remR=r%3, remC=c%3;
                for(let i=r-remR, k=0; k<3; k++,i++){
                    for(let j=c-remC, x=0; x<3; x++,j++){
                        if(arr[i][j]===ele && i!=r && j!=c) return false;
                    }
                }

                for(let i=0; i<8; i++){
                    //horizontal check
                    if(arr[r][i]===ele && i!=c) return false;
                    //vertical check
                    if(arr[i][c]===ele && i!=r) return false;
                }
                return true;
            }

            timeSuduko();
        }
        timeSuduko();
        console.log(arr);
    }
    suduko();


}