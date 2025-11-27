'use client';

import client from "@/lib/rpc";
import { SignInFormType, SignUpFormType } from "@/lib/validations/authValidators";
import { useMutation } from "@tanstack/react-query";

export const useLogin = () => {
    return useMutation({
        mutationFn: async (data: SignInFormType) => {
            const res = await client.api.auth.login.$post({
                json: data
            });

            if (!res) {
                throw new Error("Login failed");
            }

            return await res.json();
        },
        onError: (error) => {
            console.error("Login error:", error);
        },
        onSuccess: (data) => {
            console.log("Login successful:", data);
        }
    })
}

export const useCreateAccount = () => {
    return useMutation({
        mutationFn: async (data: SignUpFormType) => {
            const res = await client.api.auth.register.$post({
                json: data
            });

            if (!res) {
                throw new Error("Account creation failed");
            }

            return await res.json();
        },
        onError: (error) => {
            console.error("Account creation error:", error);
        },
        onSuccess: (data) => {
            console.log("Account creation successful:", data);
        }
    })
}