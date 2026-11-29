export interface LoginInterface {
    login: LoginStateInterface
    loading: boolean;
    error: boolean;

}

export interface LoginStateInterface {
    userName: string;
    password: string
}