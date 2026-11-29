import axios from "axios";
import { BASEURL } from "@Constant/Api";

const TOKEN = "111"

export const apiClient = axios.create({
    baseURL: BASEURL,
    headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: "application/json",
    },
});