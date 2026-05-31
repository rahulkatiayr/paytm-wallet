import express from "express"
const app = express();
import {prisma} from "@repo/db"

app.post("/hdfc-webhook", async (req, res) => {

    const payment_information= {
        token:req.body.token,
        userId:req.body.user_identifier,
        amount:req.body.amount,
    }

    try{

        await prisma.$transaction([

            prisma.balance.update({
                where:{
                    userId: Number(payment_information.token),
                },
                data:{
                    amount:{
                        increment:payment_information.amount,
                    }
                }
            }),

            prisma.onRampTransaction.update({
                where:{
                    token:payment_information.token,
                },
                data:{
                    status : "Success",
                }
            })

        ])

        return res.status(200).json({
            message: "Success",
        })

    }catch(err){
        res.status(400).json({
            message: "Error while doing transaction",
        })

    }

})
