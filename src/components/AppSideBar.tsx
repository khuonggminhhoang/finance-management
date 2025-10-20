'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import Image from 'next/image';
import {
  ChartLineIcon,
  ChevronUp,
  CircleHelpIcon,
  HomeIcon,
  SettingsIcon,
  TablePropertiesIcon,
  User2,
  WalletIcon,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { User } from '@/types/user';

export function AppSideBar() {
  const pathName = usePathname();
  const { firstName, lastName } =
    useAuthStore(({ user }): User => user as User) || {};
  const items = [
    {
      title: 'Dashboard',
      url: '/',
      icon: HomeIcon,
    },
    {
      title: 'Transactions',
      url: '/transactions',
      icon: ChartLineIcon,
    },
    {
      title: 'My Wallets',
      url: '/wallets',
      icon: WalletIcon,
    },
    {
      title: 'Categories',
      url: '/categories',
      icon: TablePropertiesIcon,
    },
    {
      title: 'Settings',
      url: '/settings',
      icon: SettingsIcon,
    },
  ];
  return (
    <Sidebar side="left" variant="inset">
      <SidebarHeader>
        <SidebarMenuButton asChild className="w-full h-full pb-0">
          <Link href="/">
            <Image
              alt="logo.png"
              src="/images/logo.png"
              className="w-2/3 h-auto"
              width={100}
              height={25}
            />
          </Link>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <hr />
        <SidebarGroup>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem
                key={item.title}
                className={`flex items-center h-[2.5rem] rounded-xs ${(item.url === '/' ? pathName === '/' : pathName.startsWith(item.url)) ? 'bg-lime-400' : 'hover:bg-lime-100'}`}
              >
                <SidebarMenuButton
                  asChild
                  className={`text-gray-500 ${(item.url === '/' ? pathName === '/' : pathName.startsWith(item.url)) ? 'hover:bg-transparent hover:text-gray-950 text-gray-950' : 'hover:bg-lime-100'}`}
                >
                  <Link href={item.url} className="text-base font-bold">
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem
            className={`flex items-center h-[2.5rem] rounded-xs ${pathName === '/help' ? 'bg-lime-400' : 'hover:bg-lime-100'}`}
          >
            <SidebarMenuButton
              asChild
              className={`text-gray-500 ${pathName === '/help' ? 'hover:bg-transparent hover:text-gray-950 text-gray-950' : 'hover:bg-lime-100'}`}
            >
              <Link href="/help" className="text-base font-bold">
                <CircleHelpIcon />
                <span>Help</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  <User2 /> {`${lastName} ${firstName}`}
                  <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-[--radix-popper-anchor-width]"
              >
                <Link href="/profile/me">
                  <DropdownMenuItem>
                    <span>My Account</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem>
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
