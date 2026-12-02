import { Dispatch } from "@reduxjs/toolkit";
import LoginSlice, { setError, setLoading } from "@redux/LoginSlice";
import { login } from "@Api/Login";

export interface LoginData {
    userName: string
    password: string
}

const loginUser = ({ userName, password }: LoginData) => {
    return async (dispatch: Dispatch) => {
        try {
            dispatch(setLoading(true))
            dispatch(setError(false))
            const loginUser = await login({ userName: userName, password: password })
            console.log(loginUser);

            localStorage.setItem("access_token", loginUser?.data?.accessToken)
            
            dispatch(setLoading(false))
            dispatch(setError(false))

        } catch (error: unknown) {
            dispatch(setError(true))
            dispatch(setLoading(false))
            throw error
        }
    }
}

export { loginUser }