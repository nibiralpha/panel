import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { LoginInterface, LoginStateInterface } from "@app-types/state/LoginState";

const initialState: LoginInterface = {
    login: {
        userName: "",
        password: ""
    },
    loading: false,
    error: false
}

export const LoginSlice = createSlice({
    name: "login",
    initialState,
    reducers: {
        setLoginData: (state, action: PayloadAction<LoginStateInterface>) => {
            return { ...state, login: { ...action.payload } }
        },
        setLoading: (state, action) => {
            return { ...state, loading: action.payload }
        },
        setError: (state, action) => {
            return { ...state, error: action.payload }
        }
    }
})

export const { setLoginData, setLoading, setError } = LoginSlice.actions
export default LoginSlice.reducer