/*
    1. Print out "Program started" at the start of your code
    2. Create a Promise that resolves after 3 seconds
       and rejects after 2 seconds
    3. Log out the promise while it's pending
    4. Print out "Program in progress..." as well

    5. Print out "Program complete" if the promise fulfills
    6. Print out "Program failure" if the promise rejects

    HINT: Use setTimeout for the delay
*/


function problem1(){
    console.log("Program started");

    const mypromise =  new Promise((resolve, reject) =>{
        setTimeout(() =>{
            resolve("program Complete");
        },3000);
        setTimeout(() =>{
            reject("Program failure");
        },2000);
    })
    console.log(mypromise);

    console.log("Program in progress");

    return mypromise;
}

problem1()
    .then(result => console.log(result))
    .then(result => console.log(result))
    .catch(err => console.error(err));