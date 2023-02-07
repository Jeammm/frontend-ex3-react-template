import React, { useEffect, useState } from "react"
import { getAllMenues, getMenu } from '../services/menu'
import Card from "../component/Menucard"
import BCard from "../component/Bigcard"
import CategoryButton from "../component/CategoryButton"

function Home() {

  const [menues, setMenues] = useState([])
  const [focus, setFocus] = useState(-1)
  const [focusedMenu, setFocusedMenu] = useState([])

  useEffect(() => {
    getAllMenues().then(data => setMenues(data))
    return () => {}
  }, [])

  function changeclick(id) {
    console.log(id)
    setFocus(id)
  }

  useEffect(() => {
    getMenu(focus).then(data => setFocusedMenu(data))
    return () => {}
  }, [focus])

  const menuesComponents = menues.map(data => {
    return <Card {...data} changeclick={() => (changeclick(data.id))}/>
  })
  const focusedMenuComponents = focusedMenu.map(data => {
    return <BCard {...data} changeclick={() => (changeclick(-1))}/>
  })

  return (
    <div className="home">
      <div className="home-center">
        <div className="home-inp">
          <div className="search">
            <input></input>
          </div>
          <CategoryButton/>
        </div>
        <div className="home-menulist">
          {/* {menuesComponents} */}
          {/* {focusedMenu} */}
          {focus == -1 ? menuesComponents : focusedMenuComponents}
        </div>
      </div>
    </div>
  )
}


export default Home
