// Sum of Elements
//  Write a program to find the sum of all elements in an integer array.
//  Input: [10, 20, 30, 40]
//  Output: 100

//1) let arr=[10,20,30,40]
// let sum = 0;
// for(let i = 0;i < arr.length;i++){
//     sum = sum + arr[i]
// }
// console.log(sum)

// Second Largest and Second Smallest
//  Write a program to find the second largest and second smallest element in an array.
//  Input: [5, 8, 1, 9, 3]
//  Output: Second Largest: 8, Second Smallest: 3

//2) let arr=[5,8,1,9,3]
// arr.sort()
// console.log(arr)
// console.log("second smallet",arr[1])
// console.log("second smallet",arr[arr.length-2])

// Remove Duplicates
//  Write a program to remove duplicate elements from an integer array.
//  Input: [1, 2, 2, 3, 4, 4, 5]
//  Output: [1, 2, 3, 4, 5]

// 3)let arr=[1,2,2,3,4,4,5]
// let ans=[]
// let key=arr[0]
// ans.push(key)

// for(let i = 0; i < arr.length;i++){
//     if(key != arr[i]){
//         ans.push(arr[i])
//         key = arr[i]
//     }
// }
// console.log(ans)

// 4)Reverse an Array (with index swapping)
//  Write a program to reverse an array without using built-in functions (swap method).
//  Input: [1, 2, 3, 4, 5]
//  Output: [5, 4, 3, 2, 1]

// 4)let arr=[1,2,3,4,5]

// let ans = []

// for(let i =arr.length-1;i >=0;i--){
//     ans.push(arr[i])
// }
// console.log(ans)



// Count Even and Odd Numbers
//  Write a program to count how many even and odd numbers are in an array.
//  Input: [1, 2, 3, 4, 5, 6]
//  Output: Even: 3, Odd: 3

// let arr=[1,2,3,4,5,6]

// let odd=0
// let even = 0

// for (let i = 0;i < arr.length;i++){
//     if(arr[i] % 2 ==0){
//         even++
//     }
//     else{
//         odd++
//     }
// }

// console.log("Even number is :", even,"Odd number is :",odd)

// Find Prime Numbers in Array
//  Write a program to find all prime numbers present in an array.
//  Input: [2, 4, 5, 7, 9, 11]
//  Output: [2, 5, 7, 11]


// 7)let arr=[2,4,5,7,9,11]
// let ans = []

// for(let i = 0;i < arr.length;i++){
//     let flag = 1
//     for(let j = 2;j < arr[i];j++){
//         if(arr[i] % j==0){
//             flag = 0
//             break
//         }
//     }
//     if(flag ==1){
//         ans.push(arr[i])
//     }
// }
// console.log(ans)

//7) Merge Two Arrays
//  Write a program to merge two arrays into one array.
//  Input: [1, 2, 3] and [4, 5, 6]
//  Output: [1, 2, 3, 4, 5, 6]

// let arr=[1,2,3]
// let arr1=[4,5,6]
// let ans=[]
// for(let i = 0; i < arr.length;i++){
//     ans.push(arr[i])
// }
// for(let i = 0;i < arr1.length;i++){
//     ans.push(arr1[i])
// }
// console.log(ans)

// 8)Count Vowels
//  Write a program to count the number of vowels in a string.
//  Input: "Programming"
//  Output: 
// let str="Programming"
// let vovel=0
// for(let i = 0; i < str.length;i++){
//     if(str[i]=="a" || str[i] =="e" || str[i] =="i" || str[i] == "o" || str[i] =="u"){
//         vovel++
//     }
// }
// console.log(vovel)

// Frequency of Each Character
//  Write a program to find the frequency of each character in a string.
//  Input: "hello"
//  Output:
//  h: 1
//  e: 1
//  l: 2
//  o: 1

// let str="hello"
// let arr=str.split("")

// let ans= arr.reduce((acc,item)=>{
//     if(acc[item]){
//         acc[item]++
//     }
//     else{
//         acc[item]=1
//     }
//     return acc
// },{})

// console.log(ans)


// Longest Word in a Sentence
//  Write a program to find the longest word in a sentence.
//  Input: "The quick brown fox jumps over the lazy dog"
//  Output: "jumps"
// 10) let str="The quick brown fox jumps over the lazy dog"
// let arr=str.split(" ")
// let maxlength=0
// let ans=""
// for(let i = 0;i < arr.length;i++){
//     if(arr[i].length >= maxlength){
//         maxlength=arr[i].length
//         ans= arr[i]
//     }
// }

// console.log(ans)

// Filter Students Who Passed
//  Given an array of student objects with name and marks, return only those who passed (marks >= 35).
//  Input:
//  [
//  { name: "Amit", marks: 30 },
//  { name: "Riya", marks: 55 },
//  { name: "Sam", marks: 40 }
//  ]
//  Output:
//  [
//  { name: "Riya", marks: 55 },
//  { name: "Sam", marks: 40 }
//  ]


//  11)let arr=[
//  { name: "Amit", marks: 30 },
//  { name: "Riya", marks: 55 },
//  { name: "Sam", marks: 40 }
//  ]

//  let ans=arr.filter((curEle)=>{
//     return curEle.marks >=35
//  })
//  console.log(ans)

// 12)Find Product by ID
//  Given an array of product objects, find the product whose id matches the given id.
//  Input:
//  products = [
//  { id: 1, name: "Pen" },
//  { id: 2, name: "Book" },
//  { id: 3, name: "Bag" }
//  ],
//  id = 2
//  Output: { id: 2, name: "Book" }

//  products = [
//  { id: 1, name: "Pen" },
//  { id: 2, name: "Book" },
//  { id: 3, name: "Bag" }
//  ]

//  let id =2

//  let ans= products.find((curEle)=>{
//     return curEle.id == id
//  })
//  console.log(ans)

//13) Find Products by Category
//  Given an array of product objects, return all products that belong to a given category.
//  Input:
//  products = [
//  { name: "Shirt", category: "Clothes" },
//  { name: "Pants", category: "Clothes" },
//  { name: "Apple", category: "Food" }
//  ],
//  category = "Clothes"
//  Output:
//  [
//  { name: "Shirt", category: "Clothes" },
//  { name: "Pants", category: "Clothes" }
//  ]
// products = [
//  { name: "Shirt", category: "Clothes" },
//  { name: "Pants", category: "Clothes" },
//  { name: "Apple", category: "Food" }
//  ]

//  let category="Clothes"

//  let ans= products.filter((curEle)=>{
//     return curEle.category == category
//  })
//  console.log(ans)

// 14 Employee With Highest Salary
//  Given an array of employee objects, find the employee with the highest salary.
//  Input:
//  [
//  { name: "John", salary: 25000 },
//  { name: "Ravi", salary: 40000 },
//  { name: "Neha", salary: 32000 }
//  ]
//  Output: { name: "Ravi", salary: 40000 }

// let arr= [
//  { name: "John", salary: 25000 },
//  { name: "Ravi", salary: 40000 },
//  { name: "Neha", salary: 32000 }
//  ]
//  let max=0
// let ans=[]
// arr.forEach((i)=>{
//     if (i.salary > max){
//         max=i.salary
//         ans=i
//     }

// })
// console.log(ans)

// 15)Sort Products by Price
//  Given an array of product objects, sort them in increasing order of price.
//  Input:
//  [
//  { name: "Mouse", price: 500 },
//  { name: "Keyboard", price: 800 },
//  { name: "Monitor", price: 6000 }
//  ]
//  Output:
//  [
//  { name: "Mouse", price: 500 },
//  { name: "Keyboard", price: 800 },
//  { name: "Monitor", price: 6000 }
//  ]

// let arr= [
//  { name: "Mouse", price: 500 },
//  { name: "Keyboard", price: 800 },
//  { name: "Monitor", price: 6000 }
//  ]
// let temp=[]
// for(let i = 0;i < arr.length;i++){
//     for(let j = 0;j < arr.length-1;j++){
//         if(arr[j].price < arr[j+1].price){
//             let temp=arr[j]
//             arr[j]=arr[j+1]
//             arr[j+1]=temp
//         }
//     }
// }
// console.log(arr)



