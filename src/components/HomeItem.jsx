import React from 'react'
import { IoIosAdd } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { bagActions } from '../store/bag';
function HomeItem({item}) {
let dispatch=useDispatch()
let bagItems=useSelector((store)=>store.bag)
let elements=bagItems.indexOf(item.id)>=0;


  let handleAdd=()=>{
dispatch(bagActions.add(item.id))
  }

  let handleDelete=()=>{
dispatch(bagActions.remove(item.id))
  }


  return (
    <>
       <div className="item-container">
      <img className="item-image" src={item.image} alt="item image"/>
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      {elements?(
       
        <button className="btn-solid btn-styled theme-danger danger" onClick={handleDelete}><MdDeleteOutline /></button>
      ):(
        
        <button className="btn-solid btn-styled theme-success success" onClick={handleAdd}><IoIosAdd /></button>
      )
      }

      </div>
    </>
  )
}

export default HomeItem
