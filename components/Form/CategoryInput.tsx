import React from 'react'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { categories } from '@/utils/categories'

const CategoryInput = ({ defaultValue }: { defaultValue?: string }) => {
    const name = "category"


    return (
        <div className='mb-2 flex flex-col gap-1'>
            <Label htmlFor={name} className='capitalize'> {name} </Label>
            <Select
                name='category'
                required
                defaultValue={defaultValue || categories[0].label}
            >
                <SelectTrigger className="w-[180px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {
                        categories.map((item) => {
                            return (
                                <SelectItem value={item.label} key={item.label}>
                                    <span className='capitalize flex items-center gap-x-2'>
                                        <item.icon />
                                        {item.label}
                                    </span>
                                </SelectItem>
                            )
                        })
                    }
                </SelectContent>
            </Select>
        </div>
    )
}

export default CategoryInput