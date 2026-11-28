export interface LoginInterface {
    login: LoginStateInterface
    loading: boolean;

}

export interface LoginStateInterface {
    userName: string;
    password: string
}