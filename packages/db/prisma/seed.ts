import {prisma} from "../src/index";

const bob= async () => {
    await prisma.user.create({
       data:{
           email:"rahul@123" ,
           name:"Rahul",
           password:"123456",
           balance:{
               create:{
                   amount:200,
                   locked:0,
               },
           },
           onRampTransactions:{
               create:{
                   status:"Success",
                   amount:1000,
                   token:"token_1",
                   provider:"HDFC BANK",
               }

           }
       }

    })
}

bob().then((res)=>{
    console.log(res)
}).catch(err=>{
    console.log(err)
});