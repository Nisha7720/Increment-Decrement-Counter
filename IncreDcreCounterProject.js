const countval = document.querySelector('#counter');

const increment = () => {
    //get the value from UI
    //using parseint to convert string to int
    let value = parseInt(countval.innerText);
    //update the value
    value = value + 1;
    //set he value onto UI
    countval.innerText = value;
}

const decrement = () => {
    //get the value from UI
    let value = parseInt(countval.innerText);
    //update the value
    value = value - 1;
    //set he value onto UI
    countval.innerText = value;
}
