import React, { useState } from "react";
import AuthLayout from "../layouts/AuthLayout";
import InputField from "../components/ui/InputField";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Checkbox from "../components/ui/Checkbox";

const LoginPage = () => {
  const [form, setForm] = useState({ userId: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Submitted:", form);
    // TODO: Call backend API
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-sm mx-auto">
        <h1 className="text-2xl font-bold mb-2">Welcome!</h1>
        <p className="text-gray-600 mb-6">Let's login to your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="User ID"
            name="userId"
            placeholder="Enter User ID"
            value={form.userId}
            onChange={handleChange}
          />

          <PasswordInput
            label="Password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
          />

          <div className="flex items-center justify-between text-sm">
            <Checkbox label="Remember me" />
            <a href="#" className="text-blue-700 font-medium">
              Forgot Password?
            </a>
          </div>

          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
