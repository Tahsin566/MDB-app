"use server";

import { db } from "@/db/drizzle";
import { users } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";


export const getCurrentUser = async () => {

    try {
        const { userId ,sessionId,isAuthenticated } = await auth()
        console.log('userId',userId)
        
        if(!userId || !sessionId) return null

        const user = await db.query.users.findFirst({where: eq(users.userId, userId)})

        if(!user && userId) {
            const newUser = await db.insert(users).values({
                userId,
                sessionId,
                role: "user"
            }).returning({
                userId: users.userId,
                sessionId: users.sessionId,
                role: users.role
            })

            return {
                userId: newUser[0].userId,
                sessionId: newUser[0].sessionId,
                role: newUser[0].role,
                isAuthenticated
            }
        }
        
        return {
            userId: user?.userId,
            sessionId: user?.sessionId,
            role: user?.role,
            isAuthenticated
        }

        

    } catch (error) {
        console.log(error)
        return null
    }
}