import axios, { AxiosResponse } from "axios";
import { BASEURL } from "@Constant/Api";
import { apiClient } from "./Client";

export const login = async (data: any) => {
    return await apiClient.post("/api/v1/auth/login", data);
}