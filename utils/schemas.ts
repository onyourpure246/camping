import * as z from 'zod';
import { de } from 'zod/locales';

// const profileSchema = z.string().min(2)

export const profileSchema = z.object({
    firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
    lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
    userName: z.string().min(2, { message: "User name must be at least 2 characters" }),
})

const validateImage = () => {
    const maxFileSize = 1024 * 1024
    return z.instanceof(File)
        .refine((file) => {
            return file.size <= maxFileSize
        }, 'File size is too large. Max allowed size is 1MB')
}

export const imageSchema = z.object({
    image: validateImage()
})


export const landmarkSchema = z.object({
    name: z.string()
        .min(2, { message: "Name must be at least 2 characters" })
        .max(30, { message: "Name must be at most 30 characters" }),
    category: z.string(),
    description: z.string()
        .min(5, { message: "Description must be at least 5 characters" })
        .max(200, { message: "Description must be at most 200 characters" }),
    price: z.coerce.number().int().min(0, { message: "Price must be a positive integer" }),
    province: z.string(),
    lat: z.coerce.number(),
    lng: z.coerce.number(),
})




export const validateWithZod = (schema: z.ZodSchema, data: unknown) => {
    const result = schema.safeParse(data)

    if (!result.success) {
        const errors = result.error?.issues.map((error) => error.message).join(', ')
        throw new Error(errors);
    }
    return result.data
}