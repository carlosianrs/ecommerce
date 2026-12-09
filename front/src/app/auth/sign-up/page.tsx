'use client'

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { AtSign, Loader2, Lock, Mail, User } from "lucide-react";
import { SignUpFormSchema } from "./lib/schemas";
import { handleSignUp } from "./lib/actions";
import Image from "next/image";

export default function Page() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const form = useForm<z.infer<typeof SignUpFormSchema>>({
    resolver: zodResolver(SignUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      username: "",
      password: "",
    }
  });

  async function onSubmit(values: z.infer<typeof SignUpFormSchema>) {
    setIsLoading(true);
    await handleSignUp(values);
    setIsLoading(false);
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <Card className="gap-0 py-0 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl rounded-2xl">
        <CardContent className="grid min-h-105 grid-cols-1 md:grid-cols-2 p-0">
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col justify-center p-6 md:p-8">
            <FieldGroup className="gap-5">
              <div className="flex flex-row items-center justify-center gap-3">
                <div className="flex flex-col items-center text-center gap-1">
                  <h1 className="text-2xl font-bold">Cadastro</h1>
                  <p className="text-sm text-gray-800 dark:text-gray-400">
                    Insira as informações para criar a sua conta
                  </p>
                </div>
              </div>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState}) => (
                  <Field>
                    <FieldLabel htmlFor="form-sign-up-name">Nome</FieldLabel>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-800 dark:text-gray-400" />
                      <Input
                        {...field}
                        id="form-sign-up-name"
                        aria-invalid={fieldState.invalid}
                        placeholder="Insira o seu nome"
                        autoComplete="off"
                        disabled={isLoading}
                        className="pl-10 bg-white/5 border-gray-300 placeholder:text-gray-800 dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]}/>)}
                  </Field>
                )}
              />
              <Controller
                name="username"
                control={form.control}
                render={({ field, fieldState}) => (
                  <Field>
                    <FieldLabel htmlFor="form-sign-up-username">Usuário</FieldLabel>
                    <div className="relative">
                      <AtSign className="absolute left-3 top-3 h-4 w-4 text-gray-800 dark:text-gray-400" />

                      <Input
                        {...field}
                        id="form-sign-up-username"
                        aria-invalid={fieldState.invalid}
                        placeholder="Insira o seu usuário"
                        autoComplete="off"
                        disabled={isLoading}
                        className="pl-10 bg-white/5 border-gray-300 placeholder:text-gray-800 dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]}/>)}
                  </Field>
                )}
              />
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-sign-up-email">Email</FieldLabel>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-800 dark:text-gray-400" />

                      <Input
                        {...field}
                        id="form-sign-up-email"
                        aria-invalid={fieldState.invalid}
                        placeholder="Insira o seu email"
                        autoComplete="off"
                        disabled={isLoading}
                        className="pl-10 bg-white/5 border-gray-300 placeholder:text-gray-800 dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="form-sign-up-password">Senha</FieldLabel>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-800 dark:text-gray-400" />

                      <Input
                        {...field}
                        id="form-sign-up-password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Insira a sua senha"
                        autoComplete="off"
                        type={"password"}
                        disabled={isLoading}
                        className="pl-10 bg-white/5 border-gray-300 placeholder:text-gray-800 dark:placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </Field>
                )}
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-linear-to-br from-store to-black hover:opacity-90 text-white font-semibold shadow-lg"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />} Cadastrar
              </Button>
              <div className="text-center text-xs text-gray-800">
                Já possui cadastro?{" "}
                <Link href="/auth/sign-in" className="text-blue-600 hover:text-blue-800 underline">
                  Fazer Login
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
  )
}