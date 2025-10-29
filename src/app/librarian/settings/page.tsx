"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Settings, Mail, Bell, Key, CheckCircle, AlertCircle } from "lucide-react";

export default function SettingsPage() {
  const router = useRouter();
  const [saveStatus, setSaveStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Email Settings
  const [emailSettings, setEmailSettings] = useState({
    gmailApiKey: "",
    senderEmail: "",
    senderName: "CampusReads Library",
  });

  // Notification Settings
  const [notificationSettings, setNotificationSettings] = useState({
    enableEmailReminders: true,
    reminderDaysBefore: "3",
    enableOverdueNotifications: true,
    enableReservationAlerts: true,
  });

  // Email Templates
  const [emailTemplates, setEmailTemplates] = useState({
    dueReminder: "Dear {{studentName}},\n\nThis is a reminder that your borrowed book \"{{bookTitle}}\" is due on {{dueDate}}.\n\nPlease return it on time to avoid late fees.\n\nThank you,\nCampusReads Library",
    overdueNotice: "Dear {{studentName}},\n\nYour borrowed book \"{{bookTitle}}\" was due on {{dueDate}} and is now overdue.\n\nPlease return it as soon as possible. Late fees may apply.\n\nThank you,\nCampusReads Library",
  });

  useEffect(() => {
    const userRole = localStorage.getItem("userRole");
    if (userRole !== "librarian") {
      router.push("/login");
      return;
    }

    // Load saved settings from localStorage
    const savedEmailSettings = localStorage.getItem("emailSettings");
    if (savedEmailSettings) {
      setEmailSettings(JSON.parse(savedEmailSettings));
    }

    const savedNotificationSettings = localStorage.getItem("notificationSettings");
    if (savedNotificationSettings) {
      setNotificationSettings(JSON.parse(savedNotificationSettings));
    }

    const savedEmailTemplates = localStorage.getItem("emailTemplates");
    if (savedEmailTemplates) {
      setEmailTemplates(JSON.parse(savedEmailTemplates));
    }
  }, [router]);

  const handleSaveEmailSettings = () => {
    localStorage.setItem("emailSettings", JSON.stringify(emailSettings));
    setSaveStatus({ type: "success", message: "Email settings saved successfully!" });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleSaveNotificationSettings = () => {
    localStorage.setItem("notificationSettings", JSON.stringify(notificationSettings));
    setSaveStatus({ type: "success", message: "Notification settings saved successfully!" });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleSaveEmailTemplates = () => {
    localStorage.setItem("emailTemplates", JSON.stringify(emailTemplates));
    setSaveStatus({ type: "success", message: "Email templates saved successfully!" });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleTestEmail = async () => {
    if (!emailSettings.gmailApiKey || !emailSettings.senderEmail) {
      setSaveStatus({ type: "error", message: "Please configure Gmail API settings first." });
      setTimeout(() => setSaveStatus(null), 3000);
      return;
    }

    setSaveStatus({ type: "success", message: "Test email sent successfully! (Demo mode)" });
    setTimeout(() => setSaveStatus(null), 3000);
  };

  return (
    <DashboardLayout role="librarian">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-muted-foreground">Configure library system settings and integrations</p>
        </div>

        {saveStatus && (
          <Alert variant={saveStatus.type === "error" ? "destructive" : "default"}>
            {saveStatus.type === "success" ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <AlertCircle className="w-4 h-4" />
            )}
            <AlertDescription>{saveStatus.message}</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="email" className="space-y-6">
          <TabsList>
            <TabsTrigger value="email">
              <Mail className="w-4 h-4 mr-2" />
              Email API
            </TabsTrigger>
            <TabsTrigger value="notifications">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="templates">
              <Settings className="w-4 h-4 mr-2" />
              Email Templates
            </TabsTrigger>
          </TabsList>

          {/* Email API Settings */}
          <TabsContent value="email">
            <Card>
              <CardHeader>
                <CardTitle>Gmail API Configuration</CardTitle>
                <CardDescription>
                  Set up Gmail API for automated email notifications. You'll need to create a Gmail API key from
                  Google Cloud Console.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">Gmail API Key</Label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="api-key"
                      type="password"
                      placeholder="Enter your Gmail API key"
                      value={emailSettings.gmailApiKey}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, gmailApiKey: e.target.value })
                      }
                      className="pl-10"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Get your API key from{" "}
                    <a
                      href="https://console.cloud.google.com/apis/credentials"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Google Cloud Console
                    </a>
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sender-email">Sender Email Address</Label>
                  <Input
                    id="sender-email"
                    type="email"
                    placeholder="library@university.edu"
                    value={emailSettings.senderEmail}
                    onChange={(e) =>
                      setEmailSettings({ ...emailSettings, senderEmail: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sender-name">Sender Name</Label>
                  <Input
                    id="sender-name"
                    placeholder="CampusReads Library"
                    value={emailSettings.senderName}
                    onChange={(e) =>
                      setEmailSettings({ ...emailSettings, senderName: e.target.value })
                    }
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSaveEmailSettings}>Save Settings</Button>
                  <Button variant="outline" onClick={handleTestEmail}>
                    Send Test Email
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Setup Instructions</CardTitle>
                <CardDescription>Follow these steps to enable Gmail API integration</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Go to Google Cloud Console and create a new project</li>
                  <li>Enable the Gmail API for your project</li>
                  <li>Create OAuth 2.0 credentials or API key</li>
                  <li>Copy the API key and paste it above</li>
                  <li>Configure your sender email address</li>
                  <li>Test the configuration with a test email</li>
                </ol>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Configure when and how notifications are sent</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Reminders</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email reminders before books are due
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.enableEmailReminders}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, enableEmailReminders: checked })
                    }
                  />
                </div>

                {notificationSettings.enableEmailReminders && (
                  <div className="space-y-2 pl-4 border-l-2 border-primary">
                    <Label htmlFor="reminder-days">Send Reminder (days before due date)</Label>
                    <Input
                      id="reminder-days"
                      type="number"
                      min="1"
                      max="14"
                      value={notificationSettings.reminderDaysBefore}
                      onChange={(e) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          reminderDaysBefore: e.target.value,
                        })
                      }
                      className="max-w-xs"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Overdue Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically notify students about overdue books
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.enableOverdueNotifications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        enableOverdueNotifications: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Reservation Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Notify students when reserved books become available
                    </p>
                  </div>
                  <Switch
                    checked={notificationSettings.enableReservationAlerts}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({
                        ...notificationSettings,
                        enableReservationAlerts: checked,
                      })
                    }
                  />
                </div>

                <Button onClick={handleSaveNotificationSettings} className="mt-4">
                  Save Notification Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Email Templates */}
          <TabsContent value="templates">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Due Date Reminder Template</CardTitle>
                  <CardDescription>
                    Customize the email sent to students before books are due
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="due-reminder">Email Content</Label>
                    <Textarea
                      id="due-reminder"
                      rows={6}
                      value={emailTemplates.dueReminder}
                      onChange={(e) =>
                        setEmailTemplates({ ...emailTemplates, dueReminder: e.target.value })
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      Available variables: {"{"}
                      {"{"}studentName{"}"}, {"{"}
                      {"{"}bookTitle{"}"}, {"{"}
                      {"{"}dueDate{"}"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Overdue Notice Template</CardTitle>
                  <CardDescription>Customize the email sent when books are overdue</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="overdue-notice">Email Content</Label>
                    <Textarea
                      id="overdue-notice"
                      rows={6}
                      value={emailTemplates.overdueNotice}
                      onChange={(e) =>
                        setEmailTemplates({ ...emailTemplates, overdueNotice: e.target.value })
                      }
                    />
                    <p className="text-xs text-muted-foreground">
                      Available variables: {"{"}
                      {"{"}studentName{"}"}, {"{"}
                      {"{"}bookTitle{"}"}, {"{"}
                      {"{"}dueDate{"}"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button onClick={handleSaveEmailTemplates}>Save Templates</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
