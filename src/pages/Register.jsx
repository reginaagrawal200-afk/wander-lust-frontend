import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import Navbar from "../components/common/Navbar";
import { Button } from "../components/ui/button";
import { RefreshCcw } from "lucide-react";
import { Input } from "../components/ui/input";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import api from "../api/axios";
import { toast } from "../components/ui/toast";
import { useLocation, useNavigate } from "react-router-dom";

const formSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 5 characters"),
    email: z.string().email(5, "Email must be atleast 5 characters"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z
      .string()
      .min(8, "Confirm password must be at least 8 characters"),
  })
  .refine(
    (data) => {
      return data.password === data.confirmPassword;
    },
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    },
  );

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: location.state?.invitedEmail || "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    console.log(data);

    try {
      const response = await api.post("/auth/register", data);
      console.log(response);

      if (response.status === 201) {
        toast.add({ title: "Account created successfully!" });
        navigate("/login", {
          state: {
            from: location.state?.from,
            invitedEmail: location.state?.invitedEmail || data.email,
          },
        });
      } else {
        toast.add({ title: "Could not create your account." });
      }
    } catch (error) {
      console.log(error.message);
      toast.add({ title: error.message || "Some error occured" });
    }
  };

  return (
    <main>
      <Navbar />

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-1/4 mx-auto mt-20"
      >
        <Card className="w-full">
          <CardHeader className="border-b">
            <CardTitle className="text-2xl">Register to WanderWise</CardTitle>

            <CardDescription>Enter your credentials below</CardDescription>

            <CardAction>
              <Button type="button">
                <RefreshCcw />
              </Button>
            </CardAction>
          </CardHeader>

          <CardContent className="space-y-4">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Enter your Name</FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="text"
                    placeholder="John Doe"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Enter your Email</FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="email"
                    placeholder="abc@gmail.com"
                    aria-invalid={fieldState.invalid}
                  />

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
                  <FieldLabel htmlFor={field.name}>
                    Enter your Password
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="********"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="********"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </CardContent>

          <CardFooter>
            <button
              type="submit"
              className="w-full rounded bg-red-600 px-8 py-2 text-lg text-white hover:bg-red-700"
            >
              Register
            </button>
          </CardFooter>
        </Card>
      </form>
    </main>
  );
};

export default Register;
