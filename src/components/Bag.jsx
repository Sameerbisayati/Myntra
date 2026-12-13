import Header from './Header'
import Footer from './Footer'
import BagSummary from './BagSummary'
import BagItem from './BagItem'
import { useSelector } from 'react-redux'
function Bag() {
 let items=useSelector((store)=>store.items)
 let bagItems=useSelector((store)=>store.bag)
 let finalItems=items.filter((item)=>{
  let itemIndex=bagItems.indexOf(item.id)
  return itemIndex>=0;
 })

  return (

    <> 

    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItems.map((item)=>
          <BagItem item={item}/>
          )}
        </div>
        <BagSummary/>
      </div>
    </main>
</>
  )
}

export default Bag
