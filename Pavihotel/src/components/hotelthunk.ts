import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axios";

export const gethotel=createAsyncThunk(
    "gethotel",
    async()=>
    {
        const response=await axiosInstance.get("Master/gethotels");
        return response.data;
    }
)