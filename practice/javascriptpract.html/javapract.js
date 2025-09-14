console.log('Testing my first javascript code')
let myVariable = 'learning javascript is fun!'

alert ("pop up")

function getareaofcircle (radius) {
    return Math.PI * Math.pow (radius, 2);
}
console.log(getareaofcircle(3));

function getrandompassword(){
   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
   let password = "";
   for (let i = 0; i <12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
   }
   return password;
}

