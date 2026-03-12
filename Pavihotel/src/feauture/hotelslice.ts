import { createSlice } from "@reduxjs/toolkit"
import { gethotel } from "../components/hotelthunk"

type Ihotel=
{
    Id:number,
    Name:string,
    Location:string,
    Price:number
}
type IhotelState=
{
    hotel:Ihotel[],
    loading:boolean
}
const hotelState:IhotelState=
{
    hotel:[],
    loading:false
}


const hotelSlice=createSlice(
    {
        name:"hotel",
        initialState:hotelState,
        reducers:{},
        extraReducers:(builder)=>
        {
          builder.addCase(gethotel.fulfilled,(state,action)=>    
            {
               state.hotel=action.payload;
            }
          )
        }
      
    }
    
);

export default hotelSlice.reducer;