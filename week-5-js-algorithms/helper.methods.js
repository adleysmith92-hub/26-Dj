class Helpers {
    getUsersByAge(response, ageMin, ageMax) {
    //const users = [];  
        // Your code here (arrow function is = then the word function (a,b)
         const users = response.users.filter(user => user.age >= ageMin && user.age <= ageMax).map(user => user.name)
      
       
         //response.users.forEach(user => {
           // if(user.age >= ageMin && user.age <= ageMax)users.push(user.name); 
            
         //console.log(helperMethods.getUsersByAge(response, 30, 40)); // [ Alice, Eva, Frank, Henry, Karon ] 
            return users;}


          
    


      getUsersByRole(response, role) {
      //const users = [response.users];
       
       // Your code here
       const users = response.users.filter(user => user.role === role).map(user => user.name) 
          
              
           return users;}
     
     

        



     getUsersByCountry(response, country) {
//         const users = [];

//         // Your code here
     const users = response.users.filter(user => user.country === country).map(user => user.name) 
        
     
   return users;} 






  getUsersByBalance(response, minBalance, maxBalance) {
//    const users = response.users
     
//         // Your code here
   const users = response.users.filter(user => user.balance >= minBalance && user.balance <= maxBalance).map(user => user.name)  


   return users;}




}

// }
// // console.log(helperMethods.getUsersByAge(response, 30, 40)); // [ Alice, Eva, Frank, Henry, Karon ]
// // console.log(helperMethods.getUsersByRole(response, 'admin')); // [ Alice, Eva, Henry ]
// // console.log(helperMethods.getUsersByCountry(response, 'USA')); // [ Alice, David, Henry ]
// // console.log(helperMethods.getUsersByBalance(response, 1100, 2000)); // [ David ]


 export default new Helpers();



