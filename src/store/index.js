import {configureStore} from '@reduxjs/toolkit' 
import itemsSlice from './itemsSlice'
import fetching from './fetching'
import bag from './bag'

let myntraStore=configureStore({
  reducer:{
    items:itemsSlice.reducer,
    fetching:fetching.reducer,
    bag:bag.reducer
  }

})

export default myntraStore