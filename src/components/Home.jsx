import React from 'react'
import HomeItem from './HomeItem'
import {useSelector} from 'react-redux'
function Home() {
let items=useSelector((store=>store.items)) 

  return (
    <div>
      <div class="items-container">
        {items.map((item)=>(
          <HomeItem key={item.id} item={item}/>

        ))}
        </div>
    </div>
  )
}

export default Home
