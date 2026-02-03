function checkPalindrome(){
    var str = document.getElementById("input").value;
        if(str === ""){
            alert("Please enter a string.");
            return; 
        }
        if (str === str.split("").reverse().join("")) {
            document.getElementById("result").innerHTML = "The string is a palindrome!";
        } 
        else {
            document.getElementById("result").innerHTML = "The string is not a palindrome!";
        }
        setTimeout(function () {
            document.getElementById("result").innerHTML = "";
        }, 3000);
}