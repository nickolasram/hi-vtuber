"use server"
import Form from 'next/form'
import { promises as fs } from 'fs';
import {
    PutObjectCommand,
    S3Client,
    S3ServiceException,
} from "@aws-sdk/client-s3";
import sanitize from "sanitize-filename";
import {randomUUID} from "node:crypto";

const Page=()=>{
    /**
     * Upload a file to an S3 bucket.
     * @param {{ filePath: string }}
     */

    async function testRead(formData:FormData){
        "use server"
        const uploadedFile = formData.get('uploadFile');
        // @ts-expect-error name exists on image
        let name = uploadedFile!.name
        name = name.replace(/\s/g, "");
        name = sanitize(name)
        name = randomUUID() + name
        console.log(name)
        const file = uploadedFile as Blob
        const buffer = await file.arrayBuffer()
        const imageBuffer = Buffer.from(buffer)
        const client = new S3Client({});
        const command = new PutObjectCommand({
            Bucket: process.env.NEXT_PUBLIC_AWS_BUCKET,
            Key: name,
            Body: imageBuffer
        });
        try{
            const response=await client.send(command);
            console.log(response);
        } catch (caught) {
            if (
                caught instanceof S3ServiceException &&
                caught.name === "EntityTooLarge"
            ) {
                console.error(
                    `Error from S3 while uploading object to bucket. The object was too large. To upload objects larger than 5GB, use the S3 console (160GB max) or the multipart upload API (5TB max).`,
                );
            } else if (caught instanceof S3ServiceException) {
                console.error(
                    `Error from S3 while uploading object to bucket.  ${caught.name}: ${caught.message}`,
                );
            } else {
                throw caught;
            }
        }
    }

    return(
        <div className={'h-40 px-10 w-min border m-12'}>
            <Form action={testRead}>
                <input required={true} type={'file'} name={'uploadFile'} accept={'image/*'} />
                <button type={'submit'}>Submit</button>
            </Form>
        </div>
    )
}

export default Page