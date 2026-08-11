import { categories } from '../data/categories';

export default function Form() {
  return (
    <form className="space-y-5 bg-white shadow p-5 rounded-lg">
        {/* Category */}
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="category" className='font-bold'>Category:</label>
            <select 
                className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                id="category">
                {categories.map((category)=>(
                    <option key={category.id} value={category.id}>{category.name}</option>
                ))}
            </select>
        </div>

        {/* Activity */}
        <div className="grid grid-cols-1 gap-3">
            <label htmlFor="activity" className='font-bold'>Activity:</label>
            <input 
                id='activity' 
                type="text" 
                className="border border-slate-300 p-2 rounded-lg"
                placeholder='Ex: Orange juice, Salad, Exercise, Weights, Bicycle'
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
            />
        </div>

        <input 
            type="submit"
            className='bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer'
            value="Submit" />
    </form>
  )
}
