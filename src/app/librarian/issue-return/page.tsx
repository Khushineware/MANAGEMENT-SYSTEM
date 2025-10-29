"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Camera, Search, BookOpen, CheckCircle, AlertCircle, ScanLine } from "lucide-react";

export default function IssueReturnPage() {
  const router = useRouter();
  const [scanMode, setScanMode] = useState<"issue" | "return">("issue");
  const [isScanning, setIsScanning] = useState(false);
  const [studentId, setStudentId] = useState("");
  const [bookIsbn, setBookIsbn] = useState("");
  const [scanResult, setScanResult] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "librarian") {
      router.push("/login");
      return;
    }
  }, [router]);

  const startCamera = async () => {
    setIsScanning(true);
    setScanResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setScanResult({ type: "error", message: "Camera access denied. Please enable camera permissions." });
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
    }
    setIsScanning(false);
  };

  const simulateScan = () => {
    // Simulate barcode/QR code scan
    setTimeout(() => {
      const mockIsbn = "978-0132350884";
      setBookIsbn(mockIsbn);
      setScanResult({ type: "success", message: `Scanned: ${mockIsbn}` });
      stopCamera();
    }, 1000);
  };

  const handleIssueBook = () => {
    if (!studentId || !bookIsbn) {
      setScanResult({ type: "error", message: "Please enter both Student ID and Book ISBN" });
      return;
    }
    
    setScanResult({ 
      type: "success", 
      message: `Book successfully issued to student ${studentId}. Due date: ${new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString()}` 
    });
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setStudentId("");
      setBookIsbn("");
      setScanResult(null);
    }, 3000);
  };

  const handleReturnBook = () => {
    if (!studentId || !bookIsbn) {
      setScanResult({ type: "error", message: "Please enter both Student ID and Book ISBN" });
      return;
    }
    
    setScanResult({ 
      type: "success", 
      message: `Book successfully returned by student ${studentId}. No late fees.` 
    });
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setStudentId("");
      setBookIsbn("");
      setScanResult(null);
    }, 3000);
  };

  const recentTransactions = [
    { id: "1", type: "issue", book: "Clean Code", student: "John Doe (ST001)", time: "2 min ago" },
    { id: "2", type: "return", book: "Design Patterns", student: "Jane Smith (ST002)", time: "15 min ago" },
    { id: "3", type: "issue", book: "Algorithms", student: "Mike Johnson (ST003)", time: "1 hour ago" },
    { id: "4", type: "return", book: "Database Systems", student: "Sarah Williams (ST004)", time: "2 hours ago" },
  ];

  return (
    <DashboardLayout role="librarian">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Issue & Return Books</h2>
          <p className="text-muted-foreground">Process book loans and returns with QR/barcode scanning</p>
        </div>

        <Tabs value={scanMode} onValueChange={(value) => setScanMode(value as "issue" | "return")}>
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="issue">Issue Book</TabsTrigger>
            <TabsTrigger value="return">Return Book</TabsTrigger>
          </TabsList>

          <TabsContent value="issue" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Issue New Book</CardTitle>
                <CardDescription>Scan or manually enter book and student details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Camera Scanner */}
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  {isScanning ? (
                    <div className="space-y-4">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full max-w-md mx-auto rounded-lg"
                      />
                      <div className="flex gap-2 justify-center">
                        <Button onClick={simulateScan}>
                          <ScanLine className="w-4 h-4 mr-2" />
                          Simulate Scan
                        </Button>
                        <Button variant="outline" onClick={stopCamera}>
                          Stop Camera
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Camera className="w-12 h-12 mx-auto text-muted-foreground" />
                      <p className="text-muted-foreground">Scan book barcode or QR code</p>
                      <Button onClick={startCamera}>
                        <Camera className="w-4 h-4 mr-2" />
                        Start Camera
                      </Button>
                    </div>
                  )}
                </div>

                {/* Manual Entry */}
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="student-id">Student ID</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="student-id"
                        placeholder="Enter student ID (e.g., ST001)"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="book-isbn">Book ISBN</Label>
                    <div className="relative">
                      <BookOpen className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="book-isbn"
                        placeholder="Enter or scan ISBN"
                        value={bookIsbn}
                        onChange={(e) => setBookIsbn(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                {scanResult && (
                  <Alert variant={scanResult.type === "error" ? "destructive" : "default"}>
                    {scanResult.type === "success" ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <AlertCircle className="w-4 h-4" />
                    )}
                    <AlertDescription>{scanResult.message}</AlertDescription>
                  </Alert>
                )}

                <Button onClick={handleIssueBook} className="w-full">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Issue Book
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="return" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Return Book</CardTitle>
                <CardDescription>Process book returns and calculate any late fees</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Camera Scanner */}
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  {isScanning ? (
                    <div className="space-y-4">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full max-w-md mx-auto rounded-lg"
                      />
                      <div className="flex gap-2 justify-center">
                        <Button onClick={simulateScan}>
                          <ScanLine className="w-4 h-4 mr-2" />
                          Simulate Scan
                        </Button>
                        <Button variant="outline" onClick={stopCamera}>
                          Stop Camera
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Camera className="w-12 h-12 mx-auto text-muted-foreground" />
                      <p className="text-muted-foreground">Scan book barcode or QR code</p>
                      <Button onClick={startCamera}>
                        <Camera className="w-4 h-4 mr-2" />
                        Start Camera
                      </Button>
                    </div>
                  )}
                </div>

                {/* Manual Entry */}
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="return-student-id">Student ID</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="return-student-id"
                        placeholder="Enter student ID (e.g., ST001)"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="return-book-isbn">Book ISBN</Label>
                    <div className="relative">
                      <BookOpen className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="return-book-isbn"
                        placeholder="Enter or scan ISBN"
                        value={bookIsbn}
                        onChange={(e) => setBookIsbn(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                {scanResult && (
                  <Alert variant={scanResult.type === "error" ? "destructive" : "default"}>
                    {scanResult.type === "success" ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <AlertCircle className="w-4 h-4" />
                    )}
                    <AlertDescription>{scanResult.message}</AlertDescription>
                  </Alert>
                )}

                <Button onClick={handleReturnBook} className="w-full">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Process Return
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest activity in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 border border-border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.type === "issue"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {transaction.type === "issue" ? (
                        <BookOpen className="w-4 h-4" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{transaction.book}</p>
                      <p className="text-xs text-muted-foreground">{transaction.student}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-xs">
                      {transaction.type}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{transaction.time}</p>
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
