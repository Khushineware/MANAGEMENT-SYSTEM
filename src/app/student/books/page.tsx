"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, History, Calendar, Clock } from "lucide-react";

export default function MyBooksPage() {
  const router = useRouter();

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "student") {
      router.push("/login");
    }
  }, [router]);

  const borrowedBooks = [
    {
      id: "1",
      title: "Clean Code",
      author: "Robert C. Martin",
      borrowDate: "2024-03-01",
      dueDate: "2024-03-15",
      daysLeft: 5,
      coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    },
    {
      id: "2",
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt",
      borrowDate: "2024-03-03",
      dueDate: "2024-03-12",
      daysLeft: 2,
      coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    },
  ];

  const bookHistory = [
    {
      id: "3",
      title: "Design Patterns",
      author: "Gang of Four",
      borrowDate: "2024-02-01",
      returnDate: "2024-02-15",
      status: "returned",
      coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    },
    {
      id: "4",
      title: "Refactoring",
      author: "Martin Fowler",
      borrowDate: "2024-01-15",
      returnDate: "2024-01-29",
      status: "returned",
      coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
    },
  ];

  return (
    <DashboardLayout role="student">
      <Tabs defaultValue="borrowed" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="borrowed">
            <BookOpen className="w-4 h-4 mr-2" />
            Borrowed
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="w-4 h-4 mr-2" />
            History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="borrowed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Currently Borrowed Books</CardTitle>
              <CardDescription>
                You have {borrowedBooks.length} book{borrowedBooks.length !== 1 ? "s" : ""} on loan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {borrowedBooks.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 border border-border rounded-lg"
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
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Borrowed: {new Date(book.borrowDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Due: {new Date(book.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge variant={book.daysLeft <= 2 ? "destructive" : "secondary"}>
                      {book.daysLeft} days left
                    </Badge>
                  </div>
                  <div className="flex sm:flex-col gap-2">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      Renew
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      Return
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Borrowing History</CardTitle>
              <CardDescription>Your past book loans and returns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {bookHistory.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 border border-border rounded-lg"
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
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Borrowed: {new Date(book.borrowDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Returned: {new Date(book.returnDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      ✓ Returned
                    </Badge>
                  </div>
                  <div className="flex sm:flex-col gap-2">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none">
                      Borrow Again
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
