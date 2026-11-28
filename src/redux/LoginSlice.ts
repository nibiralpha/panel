import { createSlice } from "@reduxjs/toolkit"
import { Slider } from "antd"

const initialState = {
    username: "",
    password: ""
}

export const LoginSlice = createSlice({
    name: "login",
    initialState,
    reducers: {
        setLoginData: (state, action) => {
            // return { ...state, loading: action.payload }
        },
        setLoading: (state, action) => {
            return {...state, loading: action.payload}
         }
    }
})

export const { setLoginData, setLoading } = LoginSlice.actions