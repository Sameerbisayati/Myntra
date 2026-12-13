import { createSlice } from "@reduxjs/toolkit";
import { items } from "../../old-clone/data/items";
let itemsSlice=createSlice({
  name:"item",
  initialState:[],
  reducers:{
    addInitialItem:(state,action)=>{
      return action.payload
    }
  }
})
export const itemsActions=itemsSlice.actions;

export default itemsSlice