import React from 'react'

const SearchBar = (
    {handleSubmit, value, onchange, isLoading}
) => {
  return (
    <div className='p-1 mt-10 mb-5 mx-auto my-auto text-orange-500  w-200 h-20 text-center font-bold text-2xl'>
      <form onSubmit={handleSubmit}>
        <input 
        disabled={isLoading}
        value={value}
        placeholder='Search for a recipe...'
        onChange={onchange}
        className='hover:scale-110 transition duration-200 ease-out mb-10 p-2 bg-gray-100 border-2 border-black rounded text-center'
        />
        <input 

        type="submit"
        className='ml-1 bg-orange-500 text-white font-bold py-2 px-4 rounded hover:bg-orange-700 transition duration-300 ease-in-out'
        disabled={isLoading || !value} 
        value={"Search"}
        />
      </form>
    </div>
  )
}

export default SearchBar
