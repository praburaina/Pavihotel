import { useDispatch, useSelector } from "react-redux";
import store, { type AppDispatch, type RootState } from "../store/store";
import { useEffect } from "react";
import { gethotel } from "./hotelthunk";


function Hotel()
{

   const { hotel,loading} = useSelector((state:RootState)=>state.hotel);
   const dispatch= useDispatch<AppDispatch>();

   useEffect(()=>
{
    dispatch(gethotel());
},[hotel]);




   return(<div>
     {

    hotel.map((item)=>
  
    (
   <p key={item.Id}>{item.Name}</p>

    )
)

     }


   </div>)




}
export default Hotel;