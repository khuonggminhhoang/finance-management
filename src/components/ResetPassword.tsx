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
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { validatePassword, validateRequired } from '@/validators/auth';
import { useResetPassword } from '@/hooks/useResetPassword';

export default function ResetPassword() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    newPassword: '',
    rePassword: '',
  });
  const [errors, setErrors] = useState({
    newPassword: '',
    rePassword: '',
  });
  const { resetPassword, loading } = useResetPassword();
  const param = useSearchParams();
  const token = encodeURIComponent(param.get('token') ?? '');

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    const errMsg = validateRequired(value) || validatePassword(value);
    setErrors({ ...errors, [id]: errMsg });
  };

  const handleSubmit = async () => {
    const newErrors = {
      newPassword:
        validateRequired(formData.newPassword) ||
        validatePassword(formData.newPassword),
      rePassword:
        validateRequired(formData.newPassword) ||
        validatePassword(formData.newPassword),
    };
    if (Object.values(newErrors).some((err) => err !== '')) return;
    if (formData.newPassword !== formData.rePassword) {
      setErrors({
        ...errors,
        rePassword: 'Re-password diferent from new pasword',
      });
      return;
    }
    const isReset = await resetPassword({
      newPassword: formData.newPassword,
      token: token,
    });
    if (isReset) router.replace('/login');
  };

  return (
    <div className="grid justify-items-center h-screen items-center">
      <Card className="w-[500px]">
        <CardHeader>
          <CardTitle className="text-2xl">Reset password</CardTitle>
          <CardDescription>
            Enter new password for your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="newPassword">
                  New password
                  <span style={{ color: 'red' }}>*</span>
                </Label>
                <Input
                  type="password"
                  id="newPassword"
                  value={formData.newPassword}
                  onChange={handleChangePassword}
                  placeholder="********"
                />
                {errors.newPassword && (
                  <p className="text-red-500 text-xs">{errors.newPassword}</p>
                )}
              </div>

              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="rePassword">
                  Re-enter Password
                  <span style={{ color: 'red' }}>*</span>
                </Label>
                <Input
                  type="password"
                  id="rePassword"
                  value={formData.rePassword}
                  onChange={handleChangePassword}
                  placeholder="********"
                />
                {errors.rePassword && (
                  <p className="text-red-500 text-xs">{errors.rePassword}</p>
                )}
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button
            className="w-50 bg-lime-400 hover:bg-lime-600 hover:text-neutral-100 text-black cursor-pointer"
            onClick={handleSubmit}
            disabled={loading}
          >
            Submit
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
