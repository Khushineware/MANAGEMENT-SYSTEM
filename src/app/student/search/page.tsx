"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  status: "available" | "borrowed" | "reserved";
  coverUrl: string;
  isbn: string;
  description: string;
}

export default function SearchPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "student") {
      router.push("/login");
      return;
    }

    // Mock data
    const mockBooks: Book[] = [
      {
        id: "1",
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        category: "Computer Science",
        status: "available",
        coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
        isbn: "978-0262033848",
        description: "Comprehensive introduction to algorithms and data structures",
      },
      {
        id: "2",
        title: "Artificial Intelligence: A Modern Approach",
        author: "Stuart Russell",
        category: "Computer Science",
        status: "borrowed",
        coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
        isbn: "978-0136042594",
        description: "Leading textbook in Artificial Intelligence",
      },
      {
        id: "3",
        title: "The Art of Electronics",
        author: "Paul Horowitz",
        category: "Engineering",
        status: "available",
        coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
        isbn: "978-0521809269",
        description: "Comprehensive guide to electronic circuit design",
      },
      {
        id: "4",
        title: "Principles of Economics",
        author: "N. Gregory Mankiw",
        category: "Economics",
        status: "available",
        coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
        isbn: "978-0538453059",
        description: "Introduction to microeconomics and macroeconomics",
      },
      {
        id: "5",
        title: "Campbell Biology",
        author: "Lisa A. Urry",
        category: "Biology",
        status: "reserved",
        coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
        isbn: "978-0134093413",
        description: "Comprehensive biology textbook for undergraduate students",
      },
      {
        id: "6",
        title: "Fundamentals of Physics",
        author: "David Halliday",
        category: "Physics",
        status: "available",
        coverUrl: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=600&fit=crop",
        isbn: "978-1118230725",
        description: "Classic physics textbook covering mechanics and electromagnetism",
      },
    ];

    setBooks(mockBooks);
    setFilteredBooks(mockBooks);
  }, [router]);

  useEffect(() => {
    let filtered = books;

    if (searchQuery) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (category !== "all") {
      filtered = filtered.filter((book) => book.category === category);
    }

    setFilteredBooks(filtered);
  }, [searchQuery, category, books]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500">Available</Badge>;
      case "borrowed":
        return <Badge variant="destructive">Borrowed</Badge>;
      case "reserved":
        return <Badge variant="outline">Reserved</Badge>;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        {/* Search Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by title, author, or ISBN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full md:w-64">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Economics">Economics</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Found {filteredBooks.length} book{filteredBooks.length !== 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-[3/4] relative">
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  {getStatusBadge(book.status)}
                </div>
              </div>
              <CardContent className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-lg line-clamp-1">{book.title}</h3>
                  <p className="text-sm text-muted-foreground">{book.author}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {book.category}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {book.description}
                </p>
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    disabled={book.status !== "available"}
                    variant={book.status === "available" ? "default" : "secondary"}
                  >
                    {book.status === "available" ? "Reserve" : "Unavailable"}
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <Card className="p-12">
            <div className="text-center text-muted-foreground">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No books found matching your search</p>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
