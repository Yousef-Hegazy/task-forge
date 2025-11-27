import { SignInSchema, SignUpSchema } from "@/lib/validations/authValidators";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";

const auth = new Hono()
    .post("/login",
        zValidator("json", SignInSchema),
        async (c) => {
            const data = c.req.valid("json");

            return c.json({ data });
        })
    .post("/register",
        zValidator("json", SignUpSchema),
        async (c) => {
            const data = c.req.valid("json");

            return c.json({ data });
        })
    .get("/logout", async (c) => {
        return c.json({ message: "Sign-out successful" });
    });



export default auth;