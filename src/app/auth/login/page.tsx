'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import LoginGoogle from '@/components/button/LoginGoogle';
import { useState } from 'react';
import { validatePassword, validateRequired } from '@/validators/auth';
import { useLogin } from '@/hooks/useLogin';
import { LoginRequest } from '@/types/auth';
import { useRouter } from 'next/navigation';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Script from 'next/script';
import Config from '../../../../config';

export default function Login() {
  const loginRequest: LoginRequest = {
    emailOrUsername: '',
    password: '',
  };
  const router = useRouter();
  const [formData, setFormData] = useState(loginRequest);
  const [errors, setErrors] = useState(loginRequest);
  const { login, loading } = useLogin();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    validateFunction?: (val: string) => string,
  ) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    const errorMsg: string =
      validateRequired(value) || (validateFunction?.(value) ?? '');
    setErrors({ ...errors, [id]: errorMsg });
  };

  const handleSubmit = async () => {
    const newErrors = {
      emailOrUsername: validateRequired(formData.emailOrUsername),
      password:
        validateRequired(formData.password) ||
        validatePassword(formData.password),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some((err: string) => err !== '')) return;
    const isSuccess = await login(formData);
    if (isSuccess) router.replace('/');
  };

  return (
    <GoogleOAuthProvider clientId={Config.GOOGLE_CONFIG.GOOGLE_CLIENT_ID ?? ''}>
      <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
        <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
          <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
            <Card className="w-full border-none shadow-none">
              <CardHeader>
                <CardTitle className="text-2xl">Welcome Back</CardTitle>
                <CardDescription>
                  Welcome back! Please enter your details.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="grid w-full items-center gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="email-or-username">
                        Email Or Username
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        id="emailOrUsername"
                        placeholder="example@gmail.com | username"
                        value={formData.emailOrUsername}
                        required
                        onChange={(e) => handleChange(e)}
                      />
                      {errors.emailOrUsername && (
                        <p className="text-red-500 text-xs">
                          {errors.emailOrUsername}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="password">
                        Password
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        type="password"
                        id="password"
                        placeholder="********"
                        value={formData.password}
                        onChange={(e) => handleChange(e, validatePassword)}
                        required
                      />
                      {errors.password && (
                        <p className="text-red-500 text-xs">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Checkbox id="remember" />
                        <label
                          htmlFor="remember"
                          className="text-sm font-medium ml-2 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Remember me
                        </label>
                      </span>

                      <a
                        href="/auth/forgot-password"
                        className="text-sm font-medium hover:text-indigo-500"
                      >
                        Forgot password?
                      </a>
                    </div>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button
                  className="w-full bg-lime-400 hover:bg-lime-600 hover:text-neutral-100 text-black cursor-pointer"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  Sign In
                </Button>
                <LoginGoogle />

                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Dont have an account?
                  </p>
                  <a
                    href="/auth/register"
                    className="text-xs ml-1 hover:text-indigo-500"
                  >
                    Sign up for free
                  </a>
                </div>
              </CardFooter>
            </Card>
          </div>

          <div className="flex-1 bg-indigo-100 text-center hidden lg:flex">
            <div className="m-12 xl:m-16 w-full bg-contain bg-center bg-no-repeat background">
              <img src="https://s3.ap-southeast-2.amazonaws.com/finance-management-dev/img/default/1748840572218-VjStWmiR-background_image.png" />
            </div>
          </div>
        </div>
      </div>
      <Script src="https://accounts.google.com/gsi/client" async />
    </GoogleOAuthProvider>
  );
}
