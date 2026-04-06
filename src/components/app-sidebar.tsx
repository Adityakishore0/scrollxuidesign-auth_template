"use client"

import * as React from "react"
import {
  GalleryVerticalEnd,
} from "lucide-react"


import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "ahdeetai",
    email: "m@example.com",
    avatar: "/avatars/ahdeetai.jpg",
  },
  teams: [
    {
      name: "ScrollX Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
  ],
}

export function AppSidebar({ user, ...props }: { user?: any } & React.ComponentProps<typeof Sidebar>) {
  const generateAvatarColor = (name: string) => {
    const colors = [
      'bg-red-500',
      'bg-orange-500',
      'bg-yellow-500',
      'bg-green-500',
      'bg-blue-500',
      'bg-indigo-500',
      'bg-purple-500',
      'bg-pink-500',
    ];
    const hash = name.charCodeAt(0) + name.charCodeAt(name.length - 1);
    return colors[hash % colors.length];
  };

  const userData = user && user.fullName ? {
    name: user.fullName,
    email: user.email || 'No email',
    avatar: user.avatar,
    avatarColor: generateAvatarColor(user.fullName),
  } : data.user;

  return (
    <Sidebar
  collapsible="icon"
  className="flex flex-col h-full"
  {...props}
>
  <SidebarHeader>
    <TeamSwitcher teams={data.teams} />
  </SidebarHeader>
  <SidebarContent className="flex-1" />
  <SidebarFooter>
    <NavUser user={userData} />
  </SidebarFooter>
  <SidebarRail />
</Sidebar>
  )
}
