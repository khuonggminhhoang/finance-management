'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DatePickerGenerate } from '@/components/date-picker/DatePickerGenerate';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import * as _ from 'lodash';
import {
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
  Form,
} from '@/components/ui/form';
import { User } from '@/types/user';
import { useProfileUser } from '@/hooks/useProfile';

const schema = z.object({
  firstName: z
    .string()
    .min(1, { message: 'First name is required' })
    .optional(),
  lastName: z.string().min(1, { message: 'Last name is required' }).optional(),
  phoneNumber: z
    .string()
    .min(10, { message: 'Phone number must contain at least 10 characters' })
    .optional(),
  email: z.string().email({ message: 'Invalid email address' }).optional(),
  dob: z.date().optional(),
});

type FormData = z.infer<typeof schema>;

export default function ProfileMe() {
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState<File>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string>();
  const [user, setUser] = useState<User>();
  const { retrieveProfile, updateProfile } = useProfileUser();

  useEffect(() => {
    const getUser = async () => {
      const user = await retrieveProfile();
      if (user) {
        setUser(user);
      }
    };
    getUser();
  }, []);

  useEffect(() => {
    form.reset({
      dob: user?.dob ? new Date(user.dob) : undefined,
      lastName: user?.lastName,
      firstName: user?.firstName,
      email: user?.email,
      phoneNumber: user?.phoneNumber,
    });
  }, [user]);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const onSubmit = async (data: FormData) => {
    _.assign(data, { photoFile: avatar });
    setLoading(true);
    await updateProfile(data);
    setLoading(false);
  };

  return (
    <Card className="mt-8 gap-10">
      <CardHeader>
        <CardTitle>Account information</CardTitle>
        <CardDescription>
          Manage profile information to secure your account.
        </CardDescription>
        <Separator />
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 flex flex-col">
              <div className="flex flex-col md:flex-row gap-4 mt-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your first name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your last name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-6">
                <FormField
                  control={form.control}
                  name="dob"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Date of Birth</FormLabel>
                      <div>
                        <DatePickerGenerate
                          {...field}
                          onChange={(date) => form.setValue('dob', date!)}
                          disableSelectTime={true}
                          stringFormat="dd/MM/yyyy"
                        />
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter your phone number"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex-1 mt-6">
                <FormField
                  disabled
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="hidden lg:block w-px bg-border"></div>

            <div className="flex-1 flex flex-col items-center justify-center gap-4 mt-6 lg:mt-0">
              <Avatar className="w-40 h-40 ring">
                <AvatarImage
                  src={previewUrl ?? user?.image?.url}
                  className="object-cover"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>

              <div className="text-center text-sm text-gray-500">
                <p>Maximum file size: 5 MB</p>
                <p>Accepted formats: .JPEG, .PNG</p>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                Update avatar
              </Button>

              <Input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </CardContent>

          <CardFooter>
            <Button
              type="submit"
              className="bg-lime-400 hover:bg-lime-500 text-black"
              disabled={loading}
            >
              Save profile
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
