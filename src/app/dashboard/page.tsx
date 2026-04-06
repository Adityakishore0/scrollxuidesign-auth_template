'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppSidebar } from '@/components/app-sidebar';
import {
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';

export default function Page() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const hasCookie = document.cookie.includes('isAuthed=true');

      if (!hasCookie) {
        router.push('/login');
        return;
      }

      try {
        const response = await fetch('/api/user', {
          credentials: 'include',
        });

        if (!response.ok) {
          router.push('/login');
          return;
        }

        const data = await response.json();
        setUser(data.user);
      } catch (err) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (loading || !user) {
    return null;
  }

  return (
    <SidebarProvider className='select=none'>
      <AppSidebar user={user} />
      <main className="flex flex-col flex-1 min-w-0 min-h-svh md:ml-(--sidebar-width) md:peer-data-[collapsible=icon]:ml-(--sidebar-width-icon) transition-[margin] duration-200 ease-linear">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Dashboard</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <div>
            <h1 className="text-4xl font-bold">Health Dashboard</h1>
            <p className="text-base text-muted-foreground">
              Track, understand, and improve your health
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <div className="rounded-xl p-4 bg-background border">
              <p className="text-sm text-muted-foreground">Heart Rate</p>
              <h2 className="text-4xl font-bold leading-none">78</h2>
              <p className="text-sm text-green-500 mt-1">Normal</p>
            </div>

            <div className="rounded-xl p-4 bg-background border">
              <p className="text-sm text-muted-foreground">Steps</p>
              <h2 className="text-4xl font-bold leading-none">6,420</h2>
              <p className="text-sm text-muted-foreground mt-1">Goal: 10,000</p>
            </div>

            <div className="rounded-xl p-4 bg-background border">
              <p className="text-sm text-muted-foreground">Sleep</p>
              <h2 className="text-4xl font-bold leading-none">6.5h</h2>
              <p className="text-sm text-yellow-500 mt-1">Needs improvement</p>
            </div>

            <div className="rounded-xl p-4 bg-background border">
              <p className="text-sm text-muted-foreground">Calories</p>
              <h2 className="text-4xl font-bold leading-none">1850</h2>
              <p className="text-sm text-muted-foreground mt-1">Daily intake</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border p-4 bg-background">
              <h3 className="text-xl font-semibold mb-3">Today’s Summary</h3>
              <ul className="space-y-2 text-base text-muted-foreground">
                <li>• Walked 64% of daily goal</li>
                <li>• Sleep below recommended level</li>
                <li>• Heart rate stable</li>
              </ul>
            </div>

            <div className="rounded-xl border p-4 bg-background">
              <h3 className="text-xl font-semibold mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="p-3 rounded-lg border hover:bg-muted text-sm">
                  Log Meal
                </button>
                <button className="p-3 rounded-lg border hover:bg-muted text-sm">
                  Add Workout
                </button>
                <button className="p-3 rounded-lg border hover:bg-muted text-sm">
                  Track Sleep
                </button>
                <button className="p-3 rounded-lg border hover:bg-muted text-sm">
                  Insights
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border p-4 bg-background">
            <h3 className="text-xl font-semibold mb-2">AI Health Insight</h3>
            <p className="text-base text-muted-foreground">
              Improving sleep duration and increasing daily steps can significantly boost your overall health performance.
            </p>
            <a href="#" className="inline-block mt-3 text-sm underline">
              Ask AI →
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border p-4 bg-background">
              <h3 className="text-xl font-semibold mb-3">Weekly Goals</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="flex justify-between">
                    <span>Steps</span>
                    <span>64%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full mt-1">
                    <div className="h-2 bg-primary rounded-full w-[64%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>Sleep</span>
                    <span>52%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full mt-1">
                    <div className="h-2 bg-primary rounded-full w-[52%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>Hydration</span>
                    <span>60%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full mt-1">
                    <div className="h-2 bg-primary rounded-full w-[60%]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border p-4 bg-background">
              <h3 className="text-xl font-semibold mb-3">Recent Logs</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Breakfast logged</span>
                  <span>8:30 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Walk 2.1 km</span>
                  <span>10:15 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Water 500ml</span>
                  <span>11:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>Lunch logged</span>
                  <span>1:30 PM</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border p-4 bg-background">
              <h3 className="text-xl font-semibold mb-3">Vitals</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Blood Pressure</span>
                  <span>120/80</span>
                </div>
                <div className="flex justify-between">
                  <span>Oxygen</span>
                  <span>98%</span>
                </div>
                <div className="flex justify-between">
                  <span>Body Temp</span>
                  <span>36.8°C</span>
                </div>
                <div className="flex justify-between">
                  <span>BMI</span>
                  <span>22.4</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border p-4 bg-background">
            <h3 className="text-xl font-semibold mb-3">Trends</h3>
            <div className="flex items-end gap-2 h-32">
              {[50, 60, 40, 80, 70, 90, 75].map((v, i) => (
                <div
                  key={i}
                  className="flex-1 bg-primary/30 rounded-md"
                  style={{ height: `${v}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}
