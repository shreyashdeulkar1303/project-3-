
// let num=53
// let num2=87
// if(num%2==0 )
// {
//     console.log(num + " is a even number")
// }else{
//     console.log(num + " is an odd number")
// }

// function
// function are block of code written to perform some specific task it is executed when it is called it promotes reusablity of code

// // function defination

// function functionname(parmaeters){
// // body of function
// // code
// }


//funtion calling
// functionname(arguments)



// function printKaro(xyz){

//     console.log(xyz)
// }

// printKaro("this data is bene send ")
// printKaro("this is data second")
// printKaro("this data is bene send ")
// printKaro("this is data second")
// printKaro("this data is bene send ")
// printKaro("this is data second")


function isEven(num){

   if(num%2==0)
   {
     console.log(num + "  is even")

   }else{
      console.log(num + "  is odd")
   }

}

// for(let i=1000;i<=2000;i++)
// {
//     isEven(i)
// }




let num=4567





function reverseMe(num){
   let rev=0
   while(num>0)
{
   let ld=num%10
   rev=rev*10+ld
   num=Math.floor(num/10)
}
 
return rev

 console.log("bayidysaiduo")
}



let q=reverseMe(17)
console.log(q)

console.log( reverseMe(447))
reverseMe(1223)









