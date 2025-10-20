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
import LoginGoogle from '@/components/button/LoginGoogle';
import { useState } from 'react';
import { useRegister } from '@/hooks/useRegister';
import { useRouter } from 'next/navigation';
import {
  validateEmail,
  validateNoSpecialChars,
  validatePassword,
  validatePhoneNumber,
  validateRequired,
} from '@/validators/auth';
import { RegisterRequest } from '@/types/auth';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Script from 'next/script';
import Config from '../../../../config';

export default function Register() {
  const registerRequest: RegisterRequest = {
    firstName: '',
    lastName: '',
    username: '',
    phoneNumber: '',
    email: '',
    password: '',
  };
  const router = useRouter();
  const [formData, setFormData] = useState({ ...registerRequest });
  const [errors, setErrors] = useState({ ...registerRequest });
  const { register, loading } = useRegister();

  const handleChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    validateFunction: (value: string) => string,
  ) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    const errorMsg: string = validateRequired(value) || validateFunction(value);
    setErrors({ ...errors, [id]: errorMsg });
  };

  const handleSubmit = async () => {
    const newErrors = {
      firstName:
        validateRequired(formData.firstName) ||
        validateNoSpecialChars(formData.firstName),
      lastName:
        validateRequired(formData.lastName) ||
        validateNoSpecialChars(formData.lastName),
      username:
        validateRequired(formData.username) ||
        validateNoSpecialChars(formData.username),
      email: validateRequired(formData.email) || validateEmail(formData.email),
      phoneNumber:
        validateRequired(formData.phoneNumber) ||
        validatePhoneNumber(formData.phoneNumber),
      password:
        validateRequired(formData.password) ||
        validatePassword(formData.password),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some((err: string) => err !== '')) return;
    const isSuccess = await register(formData);
    if (isSuccess) {
      router.replace('/auth/login');
    }
  };

  return (
    <GoogleOAuthProvider clientId={Config.GOOGLE_CONFIG.GOOGLE_CLIENT_ID ?? ''}>
      <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
        <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
          <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
            <Card className="w-full border-none shadow-none">
              <CardHeader>
                <CardTitle className="text-2xl">Create new account</CardTitle>
                <CardDescription>
                  Welcome back! Please enter your details.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="grid w-full items-center gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="firstName">
                        First Name
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="Enter your first name"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          handleChange(e, validateNoSpecialChars)
                        }
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-xs">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="lastName">
                        Last Name
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Enter your last name"
                        required
                        value={formData.lastName}
                        onChange={(e) =>
                          handleChange(e, validateNoSpecialChars)
                        }
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-xs">
                          {errors.lastName}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="username">
                        Username
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        id="username"
                        placeholder="Enter your username"
                        required
                        value={formData.username}
                        onChange={(e) =>
                          handleChange(e, validateNoSpecialChars)
                        }
                      />
                      {errors.username && (
                        <p className="text-red-500 text-xs">
                          {errors.username}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="phoneNumber">
                        Phone number
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        id="phoneNumber"
                        type="tel"
                        placeholder="(+84)-000-000-000"
                        value={formData.phoneNumber}
                        onChange={(e) => handleChange(e, validatePhoneNumber)}
                        pattern="^(\+84|0)[0-9]{9,10}$"
                        required
                      />
                      {errors.phoneNumber && (
                        <p className="text-red-500 text-xs">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <Label htmlFor="email">
                        Email
                        <span style={{ color: 'red' }}>*</span>
                      </Label>
                      <Input
                        type="email"
                        id="email"
                        placeholder="example@gmail.com"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange(e, validateEmail)}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs">{errors.email}</p>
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
                        required
                        value={formData.password}
                        onChange={(e) => handleChange(e, validatePassword)}
                      />
                      {errors.password && (
                        <p className="text-red-500 text-xs">
                          {errors.password}
                        </p>
                      )}
                    </div>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button
                  className="w-full bg-lime-400 hover:bg-lime-600 hover:text-neutral-100 text-black cursor-pointer"
                  onClick={handleSubmit}
                  disabled={loading}
                  type={'submit'}
                >
                  Create Account
                </Button>
                <LoginGoogle />

                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Already have an account?
                  </p>
                  <a
                    href="/auth/login"
                    className="text-xs ml-1 hover:text-indigo-500"
                  >
                    Sign in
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
