import axios, { AxiosResponse } from "axios";
import { BASEURL } from "@Constant/Api";
import { apiClient } from "./Client";

export const login = async (data: any) => {
    const response = await apiClient.post(`${BASEURL}/api/v1/auth/login`);
}