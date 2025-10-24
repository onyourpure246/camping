'use client'
import { Button } from '@/components/ui/button'
import { useFormStatus } from 'react-dom'
import { Heart, LoaderCircle, RotateCw } from 'lucide-react';
import { SignInButton } from '@clerk/nextjs';


type btnSize = 'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'

type SubmitButtonProps = {
    className: string,
    size?: btnSize,
    text?: string
}

export const SubmitButton = ({ className, size, text }: SubmitButtonProps) => {

    const { pending } = useFormStatus()

    return <Button
        disabled={pending}
        size={size}
        type='submit'
        className={`${className} capitalize`}>
        {
            pending
                ? <>
                    <LoaderCircle className="animate-spin" />
                    <span> Please wait...</span>
                </>
                : <p>{text}</p>

        }
    </Button>
}

export const SignInCardButton = () => {
    return (
        <SignInButton mode='modal'>
            <Button size='icon' variant='outline'>
                <Heart />
            </Button>
        </SignInButton>
    )
}


export const CardSubmitButton = ({ isFavorite }: { isFavorite: boolean }) => {
    const { pending } = useFormStatus()
    return (
        <Button
            type='submit'
            size='icon'
            variant='outline'
            className='bg-white shadow-md'
            >
            {
                pending
                ? <RotateCw color='#ff7e5f' className="animate-spin" />
                : isFavorite
                ? <Heart fill='#ff7e5f' color="#ff7e5f" />
                : <Heart color='#ff7e5f' />
            }
        </Button>
    )

}