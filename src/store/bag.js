import { createSlice } from "@reduxjs/toolkit";

let bag=createSlice({
  'name':'bag',
  initialState:[],
  reducers:{
    add:(state,action)=>{
      state.push(action.payload)
    },
    remove:(state,action)=>{
      return state.filter((id)=>id!==action.payload)
    }
  }
})

export const bagActions=bag.actions;

export default bag;