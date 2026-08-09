// Array of names
// // let names = ["Prince", "Ghost", "Richard", "Lander"];

// // // Loop through the array
// // for (let i = 0; i < names.length; i++) {
// //   console.log(names[i]);
// // }

// // let age = 20;
// // if (age >= 18) {
// //   console.log("You are an adult.");
// // } else {
// //   console.log("You are a minor.");
// // }


// function addThree(a, b, c) {
//   return a + b + c;
// }

// let result = addThree(5, 10, 15);
// console.log( result);

let user = {
    username: "admin",
    password: "1234"
}


function Login(username, password){
   
    if (username === user.username && password === user.password){
        return ("Login successfull")
    } else {
        return ("Invalid credentials")
    }
    
}
console.log(Login("admin", "1234"));