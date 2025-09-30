import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, Shield } from "lucide-react";
import { createUser, loginUser } from "@/lib/firestore";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password required"),
  name: z.string().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<"credentials" | "signup">("credentials");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError("");
    try {
      if (step === "credentials") {
        const user = await loginUser(data.email, data.password);
        if (user) {
          localStorage.setItem("user", JSON.stringify({ email: data.email, name: user.name }));
          navigate("/");
        }
      } else if (step === "signup") {
        await createUser({ 
          email: data.email, 
          name: data.name || "User", 
          password: data.password 
        });
        localStorage.setItem("user", JSON.stringify({ email: data.email, name: data.name || "User" }));
        navigate("/");
      }
    } catch (error: any) {
      setError(error.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Shield className="h-6 w-6 text-green-600" />
            {step === "signup" ? "Create Account" : "Login"}
          </CardTitle>
          <CardDescription>
            {step === "signup" ? "Create your account" : "Access your account"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {step === "credentials" && (
              <>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input {...register("email")} type="email" placeholder="Enter email" />
                  {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setStep("signup")}
                  className="w-full"
                >
                  Create Account
                </Button>
              </>
            )}

            {step === "signup" && (
              <>
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input {...register("name")} placeholder="Enter your name" />
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input {...register("email")} type="email" placeholder="Enter email" />
                  {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Create password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Creating..." : "Create Account"}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setStep("credentials")}
                  className="w-full"
                >
                  Back to Login
                </Button>
              </>
            )}


          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;