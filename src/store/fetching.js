import { createSlice } from "@reduxjs/toolkit";

let fetching=createSlice({
  name:"fetch",
  initialState:{
    fetchingDone:false,
    currentlyFetching:false
  },
  reducers:{
    markfetchDone:(state)=>{
       state.fetchingDone=true
    },
    fetchStarted:(state)=>{
       state.currentlyFetching=true
    },
    fetchingDone:(state)=>{
       state.currentlyFetching=false
    }
  }
})

export const fetchingActions=fetching.actions;

export default fetching;