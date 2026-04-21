"use server";

import { db } from "@/db/drizzle";
import { blogs } from "@/db/schema";
import cloudinary from "@/lib/cloudinary";
import { auth } from "@clerk/nextjs/server";
import { and, desc, eq, ne, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { z } from "zod";
import { generateObject, generateText, } from "ai";

type BlogType = {
    title: string;
    category: string;
    categoryId: string;
}

const googleGenerativeAI = createGoogleGenerativeAI({ apiKey: process.env.NEXT_PUBLIC_GOOGLE_GENERATIVE_AI_API_KEY });


export const postBlogs = async (formdata: BlogType, content: string, file: File) => {

    const { userId } = await auth();

    const parsed = JSON.parse(formdata.category);
    const title = parsed.name;
    const categoryId = parsed.id;


    try {

        await db.insert(blogs).values({
            title: formdata.title,
            content: content,
            categoryId,
            category: title,
            authorId: userId as string,
            image: await uploadBlogImage(file) as string
        })

    } catch (error) {
        console.log(error)
    }
}

export async function uploadBlogImage(file: File) {

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // We wrap the callback in a Promise so we can 'await' the result
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "blogs",
                resource_type: "auto" // Good practice to handle different file types
            },
            (error, result) => {
                if (error) {
                    console.error("Cloudinary Upload Error:", error);
                    reject(error); // This triggers the catch block in your Server Action
                } else {
                    resolve(result?.secure_url || ""); // This becomes the value of the 'await'
                }
            }
        );

        // This actually sends the data to Cloudinary
        uploadStream.end(buffer);
    });
}

export const getBlogs = async () => {

    try {
        const data = await db.query.blogs.findMany({ where: eq(blogs.isFeatured, false) })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getFeaturedBlogs = async () => {

    try {
        const data = await db.query.blogs.findMany({ where: eq(blogs.isFeatured, true),orderBy: desc(blogs.date_blog_added) })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getAllBlogs = async () => {

    try {
        const data = await db.query.blogs.findMany({ orderBy: desc(blogs.date_blog_added) })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const FeatureBlog = async (id: string, isFeatured: boolean) => {

    try {
        await db.update(blogs).set({ isFeatured: !isFeatured }).where(eq(blogs.id, id))
        revalidatePath('/dashboard')
        return true
    } catch (error) {
        console.log(error)
        return false
    }
}

export const getUnFeaturedBlogs = async () => {

    try {
        const data = await db.query.blogs.findMany({ where: eq(blogs.isFeatured, false),orderBy: desc(blogs.date_blog_added) })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getSingleBlog = async (id: string) => {

    try {
        const data = await db.query.blogs.findFirst({ where: eq(blogs.id, id) })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const approvBlog = async (id: string, isApproved: boolean) => {

    try {
        await db.update(blogs).set({ isApproved: !isApproved }).where(eq(blogs.id, id))
        revalidatePath('/dashboard')
        return true
    } catch (error) {
        console.log(error)
        return false
    }
}

export const getApprovedBlogs = async () => {

    try {
        const data = await db.query.blogs.findMany({ where: eq(blogs.isApproved, true) })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getUnApprovedBlogs = async () => {

    try {
        const data = await db.query.blogs.findMany({ where: eq(blogs.isApproved, false) })
        return data
    } catch (error) {
        console.log(error)
    }
}


export const contentCheckAI = async (content: string) => {


    const { object } = await generateObject({
        model: googleGenerativeAI("gemini-robotics-er-1.5-preview"),
        schema: z.object({
            feedback: z.object({
                improvements: z.string(),
                quality: z.string(),
                reason: z.string()
            }),
            score: z.number()
        }),
        messages: [
            {
                role: "user",
                content: [
                    { type: "text", text: "Check the quality of this content: " + content + ". Please give a score between 0 and 10. Also give feedback on the content and possible improvements and give me feedback in JSON format with the following structure: {\"feedback\": {\"improvements\": \"\", \"quality\": \"\", \"reason\": \"\"}, \"score\": 0}. Use bullet points for the improvements key and reason key." },
                ],
            },
        ]
    });

    console.log('content', object)
    return object




}

export const getBlogsByCategory = async (category: string) => {

    try {
        const data = await db.query.blogs.findMany({
            where: eq(blogs.category, category[0].toUpperCase() + category.slice(1))
        })
        console.log(data)
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getRelatedBlogsByCategory = async (category: string, id: string) => {

    try {
        const data = await db.query.blogs.findMany({ where: and(eq(blogs.category, category[0].toUpperCase() + category.slice(1)), ne(blogs.id, id)),limit: 3 })
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getCategories = async () => {

    try {
        const data = await db.query.categories.findMany()
        return data
    } catch (error) {
        console.log(error)
    }
}

