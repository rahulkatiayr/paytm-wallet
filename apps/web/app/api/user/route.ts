import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@repo/db";

export async function POST() {
    console.log("DATABASE_URL:", process.env.DATABASE_URL);

    const data_all = await prisma.user.create({
        data:{
            email:"rahul@11123",
            name:"Rahul katiyar",
        }
    });

    return NextResponse.json({"data":data_all});

}

export async function GET() {

    const users=await prisma.user.findMany({
        include:{
            balance:true,
            onRampTransactions:true,
        }
    });
    return NextResponse.json({"data":users});
}

