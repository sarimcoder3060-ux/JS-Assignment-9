//Chapter 35-38

//Question1:
var time = new Date();
console.log(time)

//Question2:
function greet (a,b) {
    console.log("welcome",a,b)
}
greet("Muhammad","Sarim")

//Question3:
function sum (a,b) {
    console.log(a + b)
}
sum(5,7)

//Question4:
function calcul (a,b,c) {
    console.log(a,c,b)
}
calcul(5,7,"+")

//Question5:
function square (a) {
    console.log(a * a)
}
square(6)

//Question7:
function count (st,end) {
    for (let i = st; i <= end; i++){
        console.log(i)
    }
}
count(3,4)

//Question8:
function cal (base,hyp) {
    console.log("Hypotneous =",(base*base) + (hyp*hyp))
}
cal(3,4)

//Question9:
function area (width,hieght) {
    console.log("Area =",hieght*width)
}
area(3,4)

//Question10:
function palindrome (word) {
    if (word[0] == word[word.length - 1] && word[1] == word[word.length - 2] && word[2] == word[word.length - 3]&& word[3] == word[word.length - 4]&& word[4] == word[word.length - 5]){
        console.log("Palindrome")
    }else{
        console.log("Not palindrome")
    }
}
palindrome("madam")

//Question10:
