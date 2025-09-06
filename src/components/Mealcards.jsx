import React from 'react';
import { NavLink } from 'react-router-dom';
import './Mealcards.css';  // yaha css import karo

const Mealcards = ({ detail }) => {
  console.log(detail);
  return (
    <div className="meals">
      {!detail ? "" : detail.map((currentItem) => {
        return (
          <div className="meal-card" key={currentItem.idMeal}>
            <img src={currentItem.strMealThumb} alt={currentItem.name} />
            <p>{currentItem.strMeal}</p>
            <NavLink to={`/${currentItem.idMeal}`}>
              <button>Recipe</button>
            </NavLink>
          </div>
        )
      })}
    </div>
  )
}

export default Mealcards;

