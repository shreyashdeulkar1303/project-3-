
// Write a  program to count number of digits in a number.

// let num=1324
// let count=0
// while(num>0)
// {
//    count++

//    num=Math.floor(num/10)
// }
// console.log(count)


// Write a  program to calculate sum of digits of a number.

let num=13
let sum=0
while(num>0)
{
   let ld=num%10

   sum=sum+ld

   num=Math.floor(num/10)
}
console.log(sum)



