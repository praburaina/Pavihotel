import { configureStore } from "@reduxjs/toolkit";
import hotelreducer from "../feauture/hotelslice";
const  store= configureStore(
    {
        reducer:
        {
        hotel: hotelreducer
        }
    }
)
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
