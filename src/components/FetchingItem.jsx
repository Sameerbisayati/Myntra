import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import { fetchingActions } from '../store/fetching'
import { itemsActions } from '../store/itemsSlice'
import { useEffect } from 'react'


function fetchingItem() {
    let fetching=useSelector((store)=>store.fetching)
    let dispatch=useDispatch()

useEffect(() => {
  if(fetching.fetchingDone) return;
 
  let controller=new AbortController()
  let signal=controller.signal

  dispatch(fetchingActions.fetchStarted())
  fetch("http://localhost:8080/items",{signal})
  .then((res)=>res.json())
  .then(({items})=>{
  dispatch(fetchingActions.fetchingDone());
dispatch(fetchingActions.markfetchDone());
  dispatch(itemsActions.addInitialItem(items))
  })


  return () => {
    controller.abort()
  }
}, [fetching])




  return (
    <>

    </>
  )
}

export default fetchingItem
