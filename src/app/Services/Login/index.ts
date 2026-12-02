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
            const response = await login({ userName: userName, password: password })

            localStorage.setItem("access_token", response?.data?.accessToken);
            localStorage.setItem("user", JSON.stringify(response.data.user));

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