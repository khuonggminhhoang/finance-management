'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { validateEmail, validateRequired } from '@/validators/auth';
import { useForgotPassword } from '@/hooks/useForgotPassword';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [errorMail, setErrorMail] = useState('');
  const { forgotPassword, loading } = useForgotPassword();

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    const errMsg = validateRequired(value) || validateEmail(value);
    setErrorMail(errMsg);
  };

  const handleSubmit = async () => {
    const err = validateRequired(email) || validateEmail(email);
    setErrorMail(err);
    if (err !== '') return;
    await forgotPassword({ email: email });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
      <div className="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div className="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          <Card className="w-full border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-2xl">Forgot password?</CardTitle>
            </CardHeader>
            <CardContent>
              <form>
                <div className="grid w-full items-center gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <Label htmlFor="email">
                      Email address
                      <span style={{ color: 'red' }}>*</span>
                    </Label>
                    <Input
                      type="email"
                      id="email"
                      placeholder="example@gmail.com"
                      value={email}
                      onChange={handleChangeEmail}
                    />
                    {errorMail && (
                      <p className="text-red-500 text-xs">{errorMail}</p>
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
              >
                Reset Password
              </Button>

              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Remember your password?
                </p>
                <a
                  href="/auth/login"
                  className="text-xs ml-1 hover:text-indigo-500"
                >
                  Login here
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
  );
}
