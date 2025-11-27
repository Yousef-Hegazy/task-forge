import zod from "zod";

export const SignInSchema = zod.object({
    email: zod.email({ error: "You must enter a valid email address" }).trim(),
    password: zod.string({ error: "Password is required" }).trim().min(8, { message: "Password must be at least 8 characters long" }),
})

export type SignInFormType = zod.infer<typeof SignInSchema>;

export const SignUpSchema = zod.object({
    name: zod.string({ error: "Name is required" }).trim().min(2, { message: "Name must be at least 2 characters long" }),
    email: zod.email({ error: "You must enter a valid email address" }).trim(),
    password: zod.string({ error: "Password is required" }).trim().min(8, { message: "Password must be at least 8 characters long" }),
})

export type SignUpFormType = zod.infer<typeof SignUpSchema>;