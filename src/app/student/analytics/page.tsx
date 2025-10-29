"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import BarChartComponent from "@/components/charts/BarChartComponent";
import PieChartComponent from "@/components/charts/PieChartComponent";
import AreaChartComponent from "@/components/charts/AreaChartComponent";
import { BookOpen, Clock, TrendingUp, Award } from "lucide-react";

export default function StudentAnalyticsPage() {
  const router = useRouter();

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "student") {
      router.push("/login");
    }
  }, [router]);

  const categoryData = [
    { name: "Computer Science", value: 10 },
    { name: "Mathematics", value: 6 },
    { name: "Physics", value: 5 },
    { name: "Engineering", value: 3 },
  ];

  const monthlyReadingData = [
    { month: "Jan", books: 3 },
    { month: "Feb", books: 5 },
    { month: "Mar", books: 4 },
    { month: "Apr", books: 6 },
    { month: "May", books: 4 },
    { month: "Jun", books: 2 },
  ];

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Your Reading Analytics</h2>
          <p className="text-muted-foreground">Track your reading habits and achievements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Books Read</CardTitle>
              <BookOpen className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground mt-1">This semester</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg. Reading Time</CardTitle>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.5 days</div>
              <p className="text-xs text-muted-foreground mt-1">Per book</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Reading Streak</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 days</div>
              <p className="text-xs text-muted-foreground mt-1">Current streak</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Achievements</CardTitle>
              <Award className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7</div>
              <p className="text-xs text-muted-foreground mt-1">Badges earned</p>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Reading by Category</CardTitle>
              <CardDescription>Your most read book categories</CardDescription>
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
              <CardTitle>Category Breakdown</CardTitle>
              <CardDescription>Books read per category</CardDescription>
            </CardHeader>
            <CardContent>
              <BarChartComponent 
                data={categoryData}
                dataKey="value"
                xAxisKey="name"
                color="#8b5cf6"
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Reading Trend</CardTitle>
            <CardDescription>Your reading activity over the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChartComponent 
              data={monthlyReadingData}
              dataKey="books"
              xAxisKey="month"
              color="#3b82f6"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
            <CardDescription>Badges you've earned</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[
                { name: "Bookworm", description: "Read 10 books", earned: true },
                { name: "Speed Reader", description: "Finished a book in 3 days", earned: true },
                { name: "Diverse Reader", description: "Read from 5 categories", earned: true },
                { name: "On Time", description: "No late returns", earned: true },
                { name: "Night Owl", description: "Read 5 books after 10 PM", earned: false },
                { name: "Scholar", description: "Read 50 books", earned: false },
              ].map((achievement) => (
                <div
                  key={achievement.name}
                  className={`p-4 border rounded-lg text-center space-y-2 ${
                    achievement.earned ? "border-primary bg-primary/5" : "border-border opacity-50"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
                      achievement.earned ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    <Award
                      className={`w-6 h-6 ${achievement.earned ? "text-primary-foreground" : "text-muted-foreground"}`}
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{achievement.name}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}