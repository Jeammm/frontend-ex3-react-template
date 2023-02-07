import React, { useState, useEffect } from 'react'
import BCard from '../component/Bigcard'
import CategoryButton from '../component/CategoryButton'
import Card from '../component/Menucard'
import {getMenues, getSauces} from "../services/menu"

function Sauces() {

  const [menues, setMenues] = useState([])
  const [focus, setFocus] = useState(-1)
  const [focusedMenu, setFocusedMenu] = useState([])
  
  useEffect(() => {
    getMenues("sauces").then(data => setMenues(data))
    return () => {}
  }, [])

  function changeclick(id) {
    setFocus(id)
  }

  useEffect(() => {

    // getSauces(focus).then(data => setFocusedMenu(data))
    getSauces(focus).then(data => setFocusedMenu(data))

    return () => {}
  }, [focus])
  
  const menuesComponents = menues.map(data => {
    return <Card {...data} changeclick={() => (changeclick(data.id))}/>
  })

  const focusedMenuComponents = focusedMenu.map(data => {
    return <BCard {...data} changeclick={() => (changeclick(-1))}/>
  })


  return (

    <div className="home-center">
      <div className="home-inp">
        <div className="search">
          <input></input>
        </div>
        <CategoryButton/>
      </div>
      <div className="home-menulist">
        {focus == -1 ? menuesComponents : focusedMenuComponents}
      </div>
    </div>
    
  )
}

export default Sauces