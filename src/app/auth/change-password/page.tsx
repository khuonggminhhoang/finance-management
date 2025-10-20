import * as React from 'react';
import IconReload from '@/assets/icons/icon-reload';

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
import Image from 'next/image';

export default function ChangePassword() {
  return (
    <div className="grid justify-items-center h-screen items-center">
      <Card className="w-[500px]">
        <CardHeader>
          <CardTitle className="text-2xl">Change password</CardTitle>
          <CardDescription>
            Enter new password for your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="old-password">Old password</Label>
                <Input
                  type="password"
                  id="old-password"
                  placeholder="********"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="new-password">New password</Label>
                <Input
                  type="password"
                  id="new-password"
                  placeholder="********"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="re-password">Re-enter Password</Label>
                <Input
                  type="password"
                  id="re-password"
                  placeholder="********"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="capcha">Enter capcha code</Label>

                <div className="flex items-center justify-between grid grid-cols-6 gap-4">
                  <Input id="capcha" className="block col-span-3" />
                  <div className="cursor-pointer">
                    <IconReload />
                  </div>
                  <Image
                    className="block col-span-2"
                    src="/images/img-capcha.jpg"
                    alt={'Capcha image'}
                  />
                </div>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button className="w-50 bg-lime-400 hover:bg-lime-600 hover:text-neutral-100 text-black cursor-pointer">
            Submit
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
