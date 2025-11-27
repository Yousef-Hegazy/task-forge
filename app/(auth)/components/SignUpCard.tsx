"use client";

import ControlledInput from "@/components/ControlledInput";
import DotSeparator from "@/components/DotSeparator";
import LoadingButton from "@/components/LoadingButton";
import PasswordInput from "@/components/PasswordInput";
import { SignUpFormType, SignUpSchema } from "@/lib/validations/authValidators";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Link,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import NextLink from "next/link";
import { useForm } from "react-hook-form";
import { useCreateAccount } from "../actions";

const SignUpCard = () => {
  const { control, handleSubmit } = useForm<SignUpFormType>({
    resolver: zodResolver(SignUpSchema),
  });

  const { mutate: createAccount, isPending } = useCreateAccount();

  const onSubmit = (data: SignUpFormType) => createAccount(data);

  return (
    <Card className="h-full w-full max-w-xl rounded-md">
      <CardHeader className="flex items-center justify-center p-7 text-center">
        <CardTitle className="text-lg font-semibold">
          Create an Account
        </CardTitle>

        <CardDescription className="text-default-foreground">
          By signing up, you agree to our{" "}
          <NextLink href="/privacy" className="text-accent hover:underline">
            Privacy Policy
          </NextLink>{" "}
          and{" "}
          <NextLink href="/terms" className="text-accent hover:underline">
            Terms of Service
          </NextLink>
        </CardDescription>
      </CardHeader>

      <div className="px-7">
        <DotSeparator />
      </div>

      <CardContent className="px-7 py-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          autoComplete="none"
        >
          <ControlledInput
            control={control}
            name="name"
            placeholder="Enter your name"
          />

          <ControlledInput
            control={control}
            name="email"
            type="email"
            placeholder="Enter your email"
          />

          <PasswordInput
            control={control}
            name="password"
            placeholder="Enter your password"
          />

          <LoadingButton
            isLoading={isPending}
            type="submit"
            size="lg"
            className="primary w-full"
          >
            Sign Up
          </LoadingButton>
        </form>
      </CardContent>

      <div className="px-7">
        <DotSeparator />
      </div>

      <CardContent className="flex flex-col gap-4 p-7">
        <Button className="w-full rounded-md" variant="ghost" size="lg">
          <Image
            src="/social/google-logo.svg"
            width={20}
            height={20}
            alt="google"
          />
          Sign In with Google
        </Button>

        <Button className="w-full rounded-md" variant="ghost" size="lg">
          <Image
            src="/social/github-logo.svg"
            width={20}
            height={20}
            alt="github"
          />
          Sign In with Github
        </Button>
      </CardContent>

      <div className="px-7">
        <DotSeparator />
      </div>

      <CardFooter className="w-full text-center">
        <p className="w-full text-center">
          Already have an account?{" "}
          <Link asChild className="text-accent">
            <NextLink href="/sign-in">Sign In</NextLink>
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignUpCard;
