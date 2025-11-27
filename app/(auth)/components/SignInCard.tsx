"use client";

import ControlledInput from "@/components/ControlledInput";
import DotSeparator from "@/components/DotSeparator";
import LoadingButton from "@/components/LoadingButton";
import PasswordInput from "@/components/PasswordInput";
import { SignInFormType, SignInSchema } from "@/lib/validations/authValidators";
import {
    Button,
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    Link,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import NextLink from "next/link";
import { useForm } from "react-hook-form";
import { useLogin } from "../actions";

const SignInCard = () => {
  const { control, handleSubmit } = useForm<SignInFormType>({
    resolver: zodResolver(SignInSchema),
  });

  const { mutate: login, isPending } = useLogin();

  const onSubmit = (data: SignInFormType) => login(data);

  return (
    <Card className="h-full w-full max-w-xl rounded-md">
      <CardHeader className="flex items-center justify-center p-7 text-center">
        <CardTitle className="text-lg font-semibold">Welcome Back!</CardTitle>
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
            Sign In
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
          Don&apos;t have an account?{" "}
          <Link asChild className="text-accent">
            <NextLink href="/sign-up">Sign Up</NextLink>
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default SignInCard;
