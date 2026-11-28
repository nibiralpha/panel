import { Dispatch } from "@reduxjs/toolkit";
import LoginSlice from "@redux/LoginSlice";

export interface LoginData {
    userName: string
    password: string
}

const loginUser = ({ userName, password }: LoginData) => {
    return async (dispatch: Dispatch) => {
        try {
            console.log("DATA", userName, password);
            

        } catch (error: unknown) {
            throw error
        }
    }
}

export { loginUser }