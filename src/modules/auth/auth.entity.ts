
export interface ILoginResponse {
    email: string;
    password: string;
}

export interface ISignUpResponse extends ILoginResponse {
    username: string;
    _id: string;
}