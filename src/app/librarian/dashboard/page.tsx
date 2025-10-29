"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, TrendingUp, AlertCircle, Clock, CheckCircle } from "lucide-react";

interface Transaction {
  id: string;
  type: "issue" | "return";
  bookTitle: string;
  studentName: string;
  time: string;
  status: "completed" | "pending";
}

export default function LibrarianDashboard() {
  const router = useRouter();
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "librarian") {
      router.push("/login");
      return;
    }

    // Mock data
    setRecentTransactions([
      {
        id: "1",
        type: "issue",
        bookTitle: "Clean Code",
        studentName: "John Doe",
        time: "10 minutes ago",
        status: "completed",
      },
      {
        id: "2",
        type: "return",
        bookTitle: "Design Patterns",
        studentName: "Jane Smith",
        time: "25 minutes ago",
        status: "completed",
      },
      {
        id: "3",
        type: "issue",
        bookTitle: "Algorithms",
        studentName: "Mike Johnson",
        time: "1 hour ago",
        status: "completed",
      },
      {
        id: "4",
        type: "return",
        bookTitle: "Database Systems",
        studentName: "Sarah Williams",
        time: "2 hours ago",
        status: "completed",
      },
    ]);
  }, [router]);

  return (
    <DashboardLayout role="librarian">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="gradient-pastel rounded-2xl p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Librarian Dashboard 📖</h1>
          <p className="text-white/90">Manage your library efficiently</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Books</CardTitle>
              <BookOpen className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600">↑ 23</span> added this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Books Issued</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground mt-1">Currently borrowed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Students</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">856</div>
              <p className="text-xs text-muted-foreground mt-1">Registered users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
              <AlertCircle className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">24</div>
              <p className="text-xs text-muted-foreground mt-1">Require attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common library operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                className="h-24 flex-col space-y-2"
                variant="outline"
                onClick={() => router.push("/librarian/issue-return")}
              >
                <BookOpen className="w-6 h-6" />
                <span>Issue Book</span>
              </Button>
              <Button
                className="h-24 flex-col space-y-2"
                variant="outline"
                onClick={() => router.push("/librarian/issue-return")}
              >
                <CheckCircle className="w-6 h-6" />
                <span>Return Book</span>
              </Button>
              <Button
                className="h-24 flex-col space-y-2"
                variant="outline"
                onClick={() => router.push("/librarian/inventory")}
              >
                <BookOpen className="w-6 h-6" />
                <span>Add Book</span>
              </Button>
              <Button
                className="h-24 flex-col space-y-2"
                variant="outline"
                onClick={() => router.push("/librarian/analytics")}
              >
                <TrendingUp className="w-6 h-6" />
                <span>View Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest book issues and returns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "issue"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {transaction.type === "issue" ? (
                        <BookOpen className="w-5 h-5" />
                      ) : (
                        <CheckCircle className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.bookTitle}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.type === "issue" ? "Issued to" : "Returned by"}{" "}
                        {transaction.studentName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      {transaction.type}
                    </Badge>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {transaction.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              Attention Required
            </CardTitle>
            <CardDescription>Items that need your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div>
                  <p className="font-medium">24 Overdue Books</p>
                  <p className="text-sm text-muted-foreground">Send reminder emails</p>
                </div>
                <Button size="sm">Send Reminders</Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div>
                  <p className="font-medium">5 Books Low Stock</p>
                  <p className="text-sm text-muted-foreground">Popular titles need restocking</p>
                </div>
                <Button size="sm" variant="outline">
                  View List
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div>
                  <p className="font-medium">12 Pending Reservations</p>
                  <p className="text-sm text-muted-foreground">Books waiting to be collected</p>
                </div>
                <Button size="sm" variant="outline">
                  Manage
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
