import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { categories } from '../data/categories';
import type {Activity} from '../types'


export default function Form() {

    const [activity,setActivity] = useState<Activity>({
        category: 1,
        name: '',
        calories:0
    })

    const isValidActivity =()=>{
        const {name,calories} = activity
        return name.trim() !== '' && calories > 0
    }

    const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) =>{
        const isNumberField = ['category','calories'].includes(e.target.id)
        console.log(isNumberField)
        setActivity({
            ...activity,
            [e.target.id] : isNumberField ? +e.target.value : e.target.value
        })
        console.log(e.target.id)
    }


  return (
    <form className="space-y-5 bg-white shadow p-5 rounded-lg">

        {/* Category */}
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="category" className='font-bold'>Category:</label>
            <select 
                className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                id="category"
                value={activity.category}
                onChange={handleChange}
                >
                {categories.map((category)=>(
                    <option key={category.id} value={category.id}>{category.name}</option>
                ))}
            </select>
        </div>

        {/* Activity */}
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="name" className='font-bold'>Activity:</label>
            <input 
                id='name' 
                type="text" 
                className="border border-slate-300 p-2 rounded-lg"
                placeholder='Ex: Orange juice, Salad, Exercise, Weights, Bicycle'
                value={activity.name}
                onChange={handleChange}
            />
        </div>
        
        {/* Calories */}
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="calories" className='font-bold'>Calories:</label>
            <input 
                id='calories' 
                type="number"
                min={0}
                className="border border-slate-300 p-2 rounded-lg"
                placeholder='Calories. ex. 300 or 500'
                value={activity.calories}
                onChange={handleChange}
            />
        </div>

        <input 
            type="submit"
            className='bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10'
            value={activity.category === 1 ? 'Save Food' : 'Save Exercise'} 
            disabled={!isValidActivity()}/>
    </form>
  )
}
