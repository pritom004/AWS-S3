"use server"

import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { createPresignedPost } from "@aws-sdk/s3-presigned-post"
import { nanoid } from "nanoid"

export async function onSubmit(formData: FormData) {
    try {
        
        const client = new S3Client({
            region: process.env.AWS_REGION,
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
            }
        })

        // const command = new PutObjectCommand({
        //     Bucket: process.env.AWS_BUCKET_NAME,
        //     Key: nanoid()
        // })

        const {url, fields} = await createPresignedPost(client, {
            Bucket: process.env.AWS_BUCKET_NAME!,
            Key: nanoid()
        })

        const fromData3 = new FormData();
 
        Object.entries(fields).forEach(([key, value]) => {
            fromData3.append(key, value)
        })
        fromData3.append("file", formData.get("file") as File)

        const response = await fetch(url, {
            method: "POST",
            body: fromData3
        })

        const textResponse = await response.text()
        console.log(textResponse);
        
        if(response.ok){
            console.log("File uploaded");
        }else{
            console.log("Some error occurred during the file upload");
            
        }

    } catch (error) {
            console.error(error)
    }
}