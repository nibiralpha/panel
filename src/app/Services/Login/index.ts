import { Dispatch } from "@reduxjs/toolkit";
import LoginSlice, { setLoading } from "@redux/LoginSlice";
import { login } from "@Api/Login";

export interface LoginData {
    userName: string
    password: string
}

const loginUser = ({ userName, password }: LoginData) => {
    return async (dispatch: Dispatch) => {
        try {
            console.log("DATA", userName, password);
            dispatch(setLoading(true))
            const loginUser = await login({ userName: userName, password: password })
            dispatch(setLoading(false))

        } catch (error: unknown) {
            throw error
        }
    }
}

export { loginUser }