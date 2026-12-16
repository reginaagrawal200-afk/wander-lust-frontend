import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Field, FieldError, FieldLabel } from "../components/ui/field";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import Navbar from "../components/common/Navbar";
import api from "../api/axios";
import { toast } from "../components/ui/toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const formSchema = z.object({
  email: z.string().min(5, "Email must be atleast 5 characters"),
  password: z.string().min(8, "Password must be atleast 8 characters"),
});

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { onLogin } = useAuth();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: location.state?.invitedEmail || "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const normalizedData = {
        ...data,
        email: data.email.trim().toLowerCase(),
      };

      const response = await api.post("/auth/login", normalizedData);

      if (response.status === 200) {
        toast.add({
          title: "Logged in successfully!",
        });

        onLogin(normalizedData, response.data);

        navigate(location.state?.from || "/dashboard", {
          replace: true,
        });
      }
    } catch (error) {
      toast.add({
        title:
          error.response?.data?.message || error.message || "Could not log in",
      });
    }
  };

  return (
    <main>
      <Navbar />
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-1/4 mx-auto mt-20"
      >
        <Card className={"border-2 border-accent-foreground"}>
          <CardHeader>
            <CardTitle>Log in to WanderLust</CardTitle>
            <CardDescription>
              Enter your email and password to continue.
            </CardDescription>
          </CardHeader>

          <CardContent className={"space-y-4"}>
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
          </CardContent>

          <CardFooter className={"grid grid-cols-2 gap-2"}>
            <Button
              variant="outline"
              type="button"
              onClick={() => form.reset()}
            >
              Clear
            </Button>

            <Button type="submit">Submit</Button>
          </CardFooter>
        </Card>
      </form>

      <div className="text-sm text-gray-400 mt-6 text-center">
        Do not have an account?
        <Link
          className="text-blue-600"
          to="/register"
          state={{
            from: location.state?.from,
            invitedEmail: location.state?.invitedEmail,
          }}
        >
          Register
        </Link>
      </div>
    </main>
  );
};

export default Login;
