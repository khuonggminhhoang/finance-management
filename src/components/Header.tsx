'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, ChevronDownCircleIcon } from 'lucide-react';
import { User } from '@/types/user';
import { useAuthStore } from '@/store/useAuthStore';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export function Header() {
  const pathName: string = usePathname();
  const user: User = useAuthStore((state) => state.user) || {};
  const { logout } = useAuth();
  const router = useRouter();
  let title: string = 'Dashboard';
  const paths: string[] = [
    '/transactions',
    '/wallets',
    '/categories',
    '/settings',
    '/profile',
  ];
  paths.forEach((path) =>
    pathName.startsWith(path)
      ? (title = path.replace(/^\//, '').replace(/^\w/, (c) => c.toUpperCase()))
      : '',
  );

  const handleLogout = async () => {
    await logout();
    router.replace('/auth/login');
  };

  return (
    <div className="sticky top-0 z-2 bg-stone-50 rounded drop-shadow-sm p-2">
      <SidebarTrigger />
      <div className="flex flex-1 justify-between">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <div className="flex items-center">
          <Button variant="ghost" className="rounded-full cursor-pointer">
            <Bell />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="rounded-full cursor-pointer">
                <Avatar>
                  <AvatarImage src={user.image?.url} />
                  <AvatarFallback>AV</AvatarFallback>
                </Avatar>
                <span>{`${user.lastName} ${user.firstName}`}</span>
                <ChevronDownCircleIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <Link href="/profile/me">
                  <DropdownMenuItem>
                    Profile
                    <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem>
                  Settings
                  <DropdownMenuShortcut>⇧⌘K</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                Log out
                <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
