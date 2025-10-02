/* eslint-disable no-unused-vars */
import React from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import RecipeCard from './components/RecipeCard'
import {useState, useEffect} from 'react'



const apiURL='https://www.themealdb.com/api/json/v1/1/search.php?s=';



const App = () => {


  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchRecipes=async()=>{
    setIsLoading(true);
    const URL=apiURL+query;
    const res=await fetch(URL);
    const data=await res.json();
    console.log(data)
    setRecipes(data.meals);
    setIsLoading(false);
  } 
  useEffect(()=>{
    searchRecipes();
  },[])
  
  const handleSubmit=(e)=>{
    e.preventDefault();
    searchRecipes()
  }

  

  return (
    <div className='min-h-screen bg-gray-200 p-10 text-center'>
      <h2 className='text-orange-500 text-4xl  px-120 font-bold py-5 ease-in-out bg-black hover:scale-105  rounded transition duration-500 '>Find Delicious Recipies!!</h2>
      <SearchBar 
      handleSubmit={handleSubmit}
      value={query}
      onchange={event=>setQuery(event.target.value)}
      isLoading={isLoading}/>
      <div className='recipes'>
        {
          recipes? recipes.map((recipe)=>(
            <RecipeCard key={recipe.idMeal} recipe={recipe}/>
          )): <h2>No recipes found</h2>
        }
      </div>
    </div>
  )
}
export default App 
