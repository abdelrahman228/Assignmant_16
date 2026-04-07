import { z } from "zod";
import { login, signup } from "./auth.validation";
// export interface LoginDto {
//     email: string;
//     password: string;
// }

export type LoginDto = z.infer<typeof login.body>
export type SignUpDto = z.infer<typeof signup.body>

// export interface SignUpDto extends LoginDto {
//     username: string;
// }