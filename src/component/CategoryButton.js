import React from 'react'
import { Link } from 'react-router-dom'

function CategoryButton() {
  return (
    <div className="home-buttons">
      <Link to="/pizza" className="home-button">
        <button>Pizza</button>
      </Link>
      <Link to="/pasta" className="home-button">
        <button>Pasta</button>
      </Link>
      <Link to="/dessert" className="home-button">
        <button>Dessert</button>
      </Link>
      <Link to="/drinks" className="home-button">
        <button>Drinks</button>
      </Link>
      <Link to="/sauces" className="home-button">
        <button>Sauces</button>
      </Link>
      <Link to="/sides" className="home-button">
        <button>Sides</button>
      </Link>
    </div>
  )
}

export default CategoryButton