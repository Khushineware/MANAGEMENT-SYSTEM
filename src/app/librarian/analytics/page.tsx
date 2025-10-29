"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BarChartComponent from "@/components/charts/BarChartComponent";
import LineChartComponent from "@/components/charts/LineChartComponent";
import PieChartComponent from "@/components/charts/PieChartComponent";
import AreaChartComponent from "@/components/charts/AreaChartComponent";
import { BarChart3, TrendingUp, Users, BookOpen, Calendar } from "lucide-react";

export default function LibrarianAnalyticsPage() {
  const router = useRouter();

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "librarian") {
      router.push("/login");
    }
  }, [router]);

  const topBooksData = [
    { title: "Clean Code", borrows: 45 },
    { title: "Design Patterns", borrows: 38 },
    { title: "Algorithms", borrows: 32 },
    { title: "Physics Fund.", borrows: 28 },
    { title: "Biology Basics", borrows: 24 },
  ];

  const categoryData = [
    { name: "Computer Science", value: 892 },
    { name: "Physics", value: 654 },
    { name: "Mathematics", value: 512 },
    { name: "Engineering", value: 398 },
    { name: "Biology", value: 234 },
  ];

  const monthlyTrendData = [
    { month: "Jan", issues: 520, returns: 498 },
    { month: "Feb", issues: 580, returns: 542 },
    { month: "Mar", issues: 612, returns: 589 },
    { month: "Apr", issues: 547, returns: 568 },
    { month: "May", issues: 488, returns: 512 },
    { month: "Jun", issues: 625, returns: 598 },
  ];

  const dailyActivityData = [
    { day: "Mon", borrows: 68 },
    { day: "Tue", borrows: 54 },
    { day: "Wed", borrows: 62 },
    { day: "Thu", borrows: 58 },
    { day: "Fri", borrows: 48 },
    { day: "Sat", borrows: 32 },
    { day: "Sun", borrows: 25 },
  ];

  return (
    <DashboardLayout role="librarian">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Library Analytics</h2>
          <p className="text-muted-foreground">Comprehensive insights into library usage and trends</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Circulation</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,547</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600">↑ 12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Members</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">856</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600">↑ 8%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg. Borrows/Day</CardTitle>
              <BookOpen className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">42</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600">↑ 5%</span> from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Return Rate</CardTitle>
              <Calendar className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground mt-1">On-time returns</p>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Charts */}
        <Tabs defaultValue="popular" className="space-y-6">
          <TabsList>
            <TabsTrigger value="popular">Most Popular</TabsTrigger>
            <TabsTrigger value="categories">By Category</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="popular">
            <Card>
              <CardHeader>
                <CardTitle>Most Borrowed Books</CardTitle>
                <CardDescription>Top performing books this semester</CardDescription>
              </CardHeader>
              <CardContent>
                <BarChartComponent 
                  data={topBooksData} 
                  dataKey="borrows" 
                  xAxisKey="title"
                  color="#8b5cf6"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Circulation by Category</CardTitle>
                  <CardDescription>Distribution of borrowed books</CardDescription>
                </CardHeader>
                <CardContent>
                  <PieChartComponent 
                    data={categoryData} 
                    dataKey="value" 
                    nameKey="name"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Category Performance</CardTitle>
                  <CardDescription>Borrow counts per category</CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChartComponent 
                    data={categoryData} 
                    dataKey="value" 
                    xAxisKey="name"
                    color="#ec4899"
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Circulation Trends</CardTitle>
                  <CardDescription>Issues vs Returns over the past 6 months</CardDescription>
                </CardHeader>
                <CardContent>
                  <LineChartComponent 
                    data={monthlyTrendData}
                    dataKeys={[
                      { key: "issues", color: "#8b5cf6", name: "Books Issued" },
                      { key: "returns", color: "#10b981", name: "Books Returned" }
                    ]}
                    xAxisKey="month"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Circulation Growth</CardTitle>
                  <CardDescription>Total circulation over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <AreaChartComponent 
                    data={monthlyTrendData}
                    dataKey="issues"
                    xAxisKey="month"
                    color="#3b82f6"
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Activity Pattern</CardTitle>
                  <CardDescription>Average borrows by day of week</CardDescription>
                </CardHeader>
                <CardContent>
                  <BarChartComponent 
                    data={dailyActivityData}
                    dataKey="borrows"
                    xAxisKey="day"
                    color="#10b981"
                  />
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Peak Usage</CardTitle>
                    <CardDescription>Busiest library times</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Peak Day</p>
                      <p className="text-2xl font-bold">Monday</p>
                      <p className="text-xs text-muted-foreground">68 avg. borrows</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Peak Hour</p>
                      <p className="text-2xl font-bold">2-3 PM</p>
                      <p className="text-xs text-muted-foreground">Most active time</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Collection Health</CardTitle>
                    <CardDescription>Inventory status overview</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Total Books</p>
                        <p className="text-2xl font-bold">1,247</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Available</p>
                        <p className="text-2xl font-bold text-green-600">905</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">On Loan</p>
                        <p className="text-2xl font-bold text-blue-600">342</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Utilization</p>
                        <p className="text-2xl font-bold">27.4%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}