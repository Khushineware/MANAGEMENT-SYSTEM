"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, AlertCircle, TrendingUp, Calendar } from "lucide-react";

interface BorrowedBook {
  id: string;
  title: string;
  author: string;
  dueDate: string;
  daysLeft: number;
  coverUrl: string;
}

interface Recommendation {
  id: string;
  title: string;
  author: string;
  reason: string;
  coverUrl: string;
}

export default function StudentDashboard() {
  const router = useRouter();
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBook[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "student") {
      router.push("/login");
      return;
    }

    // Mock data
    setBorrowedBooks([
      {
        id: "1",
        title: "Clean Code",
        author: "Robert C. Martin",
        dueDate: "2024-03-15",
        daysLeft: 5,
        coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
      },
      {
        id: "2",
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        dueDate: "2024-03-12",
        daysLeft: 2,
        coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
      },
      {
        id: "3",
        title: "Design Patterns",
        author: "Gang of Four",
        dueDate: "2024-03-20",
        daysLeft: 10,
        coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
      },
    ]);

    setRecommendations([
      {
        id: "4",
        title: "Atomic Habits",
        author: "James Clear",
        reason: "Based on your interest in productivity",
        coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
      },
      {
        id: "5",
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        reason: "Popular in Psychology",
        coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
      },
    ]);
  }, [router]);

  const getStatusColor = (daysLeft: number) => {
    if (daysLeft <= 2) return "destructive";
    if (daysLeft <= 5) return "outline";
    return "secondary";
  };

  const getStatusText = (daysLeft: number) => {
    if (daysLeft <= 0) return "Overdue";
    if (daysLeft === 1) return "Due Tomorrow";
    return `${daysLeft} days left`;
  };

  return (
    <DashboardLayout role="student">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="gradient-pastel rounded-2xl p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Welcome back! 📚</h1>
          <p className="text-white/90">You have {borrowedBooks.length} books borrowed</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Books Borrowed</CardTitle>
              <BookOpen className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{borrowedBooks.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active loans</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Due Soon</CardTitle>
              <Clock className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {borrowedBooks.filter((b) => b.daysLeft <= 5).length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Within 5 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Reading Streak</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 days</div>
              <p className="text-xs text-muted-foreground mt-1">Keep it up!</p>
            </CardContent>
          </Card>
        </div>

        {/* Borrowed Books */}
        <Card>
          <CardHeader>
            <CardTitle>My Borrowed Books</CardTitle>
            <CardDescription>Track your current book loans and due dates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {borrowedBooks.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full sm:w-24 h-32 object-cover rounded-md"
                  />
                  <div className="flex-1 space-y-2">
                    <div>
                      <h3 className="font-semibold text-lg">{book.title}</h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>Due: {new Date(book.dueDate).toLocaleDateString()}</span>
                    </div>
                    <Badge variant={getStatusColor(book.daysLeft)}>
                      {getStatusText(book.daysLeft)}
                    </Badge>
                    {book.daysLeft <= 5 && (
                      <div className="space-y-1">
                        <Progress value={(book.daysLeft / 14) * 100} className="h-2" />
                        {book.daysLeft <= 2 && (
                          <div className="flex items-center gap-1 text-xs text-destructive">
                            <AlertCircle className="w-3 h-3" />
                            Please return soon to avoid fines
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex sm:flex-col gap-2">
                    <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                      Renew
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                      Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Recommended for You</CardTitle>
            <CardDescription>Books we think you'll enjoy based on your reading history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendations.map((book) => (
                <div
                  key={book.id}
                  className="flex gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-20 h-28 object-cover rounded-md"
                  />
                  <div className="flex-1 space-y-2">
                    <div>
                      <h3 className="font-semibold">{book.title}</h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                    </div>
                    <p className="text-xs text-muted-foreground italic">{book.reason}</p>
                    <Button size="sm" variant="secondary" className="w-full">
                      View Details
                    </Button>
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
