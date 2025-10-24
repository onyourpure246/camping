import { fetchFavoriteId } from '@/actions/actions';
'use server'

import { validateWithZod, profileSchema, imageSchema, landmarkSchema } from "@/utils/schemas";
import { clerkClient, currentUser } from "@clerk/nextjs/server";
import db from "@/utils/db";
import { redirect } from "next/navigation";
import { uploadFile } from "@/utils/supabase";
import { revalidatePath } from "next/cache";

const getAuthUser = async () => {
    const user = await currentUser()
    if (!user) {
        throw new Error("You are not authorized")
    };
    if (!user.privateMetadata.hasProfile) redirect('/profile/create');
    return user;
}

const renderError = (error: unknown): { message: string } => {
    return {
        message: error instanceof Error ? error.message : String(error),
    }
}

export const createProfileAction = async (prevState: any, formData: FormData) => {
    try {
        const user = await currentUser();
        if (!user) {
            throw new Error('You are not authorized')
        }

        const rawData = Object.fromEntries(formData)
        const validateField = validateWithZod(profileSchema, rawData);

        await db.profile.create({
            data: {
                clerkId: user.id,
                email: user.emailAddresses[0].emailAddress,
                profileImage: user.imageUrl ?? '',
                ...(validateField ?? {}),
            },
        })
        const client = await clerkClient()
        await client.users.updateUser(user.id, {
            privateMetadata: {
                hasProfile: true,
            }
        })



    } catch (error) {
        console.log(error);
        return renderError(error);
    }
    redirect('/');

}

export const createLandmarkAction = async (
    prevState: any,
    formData: FormData
): Promise<{ message: string }> => {
    try {
        const user = await getAuthUser();
        const rawData = Object.fromEntries(formData)
        // const validateField = validateWithZod(profileSchema, rawData);
        //1 Validate
        const file = formData.get('image') as File;
        const validateFile = validateWithZod(imageSchema, { image: file }) as { image: File };
        const validateField = validateWithZod(landmarkSchema, rawData);

        //2 Upload Image to Supabase
        const fullPath = await uploadFile(validateFile.image)
        // console.log(fullPath);

        //3 Insert to DB
        await db.landmark.create({
            data: {
                ...(validateField ?? {}),
                image: fullPath,
                profileId: user.id
            }
        })




        // return {message:'Landmark added successfully!'}

    } catch (error) {
        console.log(error);
        return renderError(error);
    }
    redirect('/')

}

export const fetchLandmarks = async (
    //search
) => {
    // code body
    const landmark = await db.landmark.findMany({
        orderBy: {
            createdAt: 'desc'
        }
    })
    return landmark;
}

export const fetchFavoriteId = async ({ landmarkId }: { landmarkId: string }) => {
    const user = await getAuthUser();
    const favorite = await db.favorite.findFirst({
        where: {
            landmarkId: landmarkId,
            profileId: user.id
        },
        select: {
            id: true
        }
    })
    return favorite?.id || null;
}

export const toggleFavoriteAction = async (prevState: {
    favoriteId: string | null;
    landmarkId: string;
    pathname: string;
}) => {
    const { favoriteId, landmarkId, pathname } = prevState

    const user = await getAuthUser();
    // console.log('fwwe',user);

    try {
        if (favoriteId) {
            await db.favorite.delete({
                where: {
                    id: favoriteId
                }
            })
        } else {
            await db.favorite.create({
                data: {
                    landmarkId: landmarkId,
                    profileId: user.id,
                }
            })
        }
        revalidatePath(pathname)
        return {
            message: favoriteId
                ? 'Removed from favorites'
                : 'Added to Favorites'
        };
    } catch (error) {
        return renderError(error);
    }
};


export const fetchFavorites = async () => {
    const user = await getAuthUser();
    const favorites = await db.favorite.findMany({
        where: {
            profileId: user.id
        },
        select: {
            landmark: {
                select: {
                    id: true,
                    name: true,
                    description: true,
                    image: true,
                    price: true,
                    province: true,
                    category: true,
                    lat: true,
                    lng: true
                }
            }
        }
    })
    return favorites.map((favorite) => favorite.landmark)
}