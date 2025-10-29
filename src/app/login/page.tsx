"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, User, Users } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"student" | "librarian">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Store role in localStorage for demo purposes
    localStorage.setItem("userRole", role);
    localStorage.setItem("userEmail", email);
    
    // Redirect based on role
    if (role === "student") {
      router.push("/student/dashboard");
    } else {
      router.push("/librarian/dashboard");
    }
  };

  return (
    <div className="min-h-screen gradient-pastel-subtle flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <BookOpen className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            CampusReads
          </h1>
          <p className="text-muted-foreground">Smart Library Management System</p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setRole("student")}
            className={`p-6 rounded-xl border-2 transition-all ${
              role === "student"
                ? "border-primary bg-primary/5 shadow-lg"
                : "border-border bg-card hover:border-primary/50"
            }`}
          >
            <User className={`w-8 h-8 mx-auto mb-2 ${role === "student" ? "text-primary" : "text-muted-foreground"}`} />
            <p className={`font-medium ${role === "student" ? "text-primary" : "text-foreground"}`}>Student</p>
          </button>
          <button
            type="button"
            onClick={() => setRole("librarian")}
            className={`p-6 rounded-xl border-2 transition-all ${
              role === "librarian"
                ? "border-secondary bg-secondary/5 shadow-lg"
                : "border-border bg-card hover:border-secondary/50"
            }`}
          >
            <Users className={`w-8 h-8 mx-auto mb-2 ${role === "librarian" ? "text-secondary" : "text-muted-foreground"}`} />
            <p className={`font-medium ${role === "librarian" ? "text-secondary" : "text-foreground"}`}>Librarian</p>
          </button>
        </div>

        {/* Login Form */}
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>
              Sign in as {role === "student" ? "a student" : "a librarian"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={role === "student" ? "student@university.edu" : "librarian@university.edu"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                style={{
                  backgroundColor: role === "student" ? "var(--primary)" : "var(--secondary)",
                }}
              >
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          Demo credentials: Any email/password combination
        </p>
      </div>
    </div>
  );
}
