"use client"

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { SignInFormSchema } from "./lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signIn } from "./lib/actions";
import Link from "next/link";
import Image from "next/image";
import z from "zod";

export default function Page() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const searchParams = useSearchParams();

  const form = useForm<z.infer<typeof SignInFormSchema>>({
    resolver: zodResolver(SignInFormSchema),
    defaultValues: {
      email: "",
      password: "",
      redirect: searchParams?.get("redirect") || "/",
      remember: false,
    },
  });

  async function handleSubmit(values: z.infer<typeof SignInFormSchema>) {
    setIsLoading(true);
    await signIn(values);
    setIsLoading(false);
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <Card className="gap-0 py-0 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl rounded-2xl">
        <CardContent className="grid min-h-105 grid-cols-1 md:grid-cols-2 p-0">
          <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col justify-center p-6 md:p-8">
            <FieldGroup className="gap-5">
              <div className="flex flex-row items-center justify-center gap-3">
                <div className="flex flex-col items-center text-center gap-1">
                  <h1 className="text-2xl font-bold">Bem-vindo</h1>
                  <p className="text-sm text-gray-800 dark:text-gray-400">
                    Entre na sua conta para continuar
                  </p>
                </div>
              </div>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Email</FieldLabel>

                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-800 dark:text-gray-500" />

                      <Input
                        {...field}
                        placeholder="Digite seu email"
                        className="pl-10 border-gray-300 placeholder:text-gray-800 dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        aria-invalid={fieldState.invalid}
                      />
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Senha</FieldLabel>

                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-800 dark:text-gray-500" />

                      <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="Digite sua senha"
                        disabled={isLoading}
                        className="pl-10 bg-white/5 border-gray-300 placeholder:text-gray-800 dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        aria-invalid={fieldState.invalid}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute top-0 right-0 bg-transparent hover:bg-transparent text-black"
                        onClick={() => setShowPassword(prev => !prev)}
                        aria-label={showPassword ? "Ocultar Senha" : "Mostrar Senha"}
                      >
                        {showPassword ? <EyeOff className="w-7 h-7" /> : <Eye className="w-7 h-7" />}
                      </Button>
                    </div>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-linear-to-br from-store to-black hover:opacity-90 text-white font-semibold shadow-lg"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />} Entrar
              </Button>

              <div className="text-center text-xs text-gray-800">
                Ainda não possui conta?{" "}
                <Link href="/auth/sign-up" className="text-blue-600 hover:text-blue-800 underline">
                  Criar conta
                </Link>
              </div>

            </FieldGroup>
          </form>
          <div className="relative hidden md:flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950">
            <div className="absolute h-64 w-64 rounded-full bg-black blur-3xl" />
            <Image
              src="/logo1.png"
              alt="Logo"
              width={140}
              height={140}
              className="relative z-10 h-auto w-52 object-contain"
              priority
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}