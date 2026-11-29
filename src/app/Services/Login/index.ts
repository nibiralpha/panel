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
            dispatch(setLoading(true))
            const loginUser = await login({ userName: userName, password: password })

            dispatch(setLoading(false))

        } catch (error: unknown) {
            dispatch(setLoading(false))
            throw error
        }
    }
}

export { loginUser }