import { z } from "zod";

export const generalValidationFields = {

    email: z.email(),
    phone: z.string().regex((/^(02|2|\+2)?01[0-25]\d{8}$/)),
    password: z.string().regex(/^(?=.*[a-z]){1,}(?=.*[A-Z]){1,}(?=.*\d){1,}(?=.*\w){1,}[\w\w\d].{8,25}$/, { error: "weak password" }),
    username: z.string({ error: "username is mandatory" }).min(2, { error: "min is 2 characters" }).max(25, { error: "max is 25 characters" }),
    confirmPassword: z.string()

}

