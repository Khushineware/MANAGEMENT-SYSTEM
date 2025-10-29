// Email service for sending notifications via Gmail API

interface EmailTemplate {
  to: string;
  subject: string;
  body: string;
}

interface NotificationData {
  studentName: string;
  studentEmail: string;
  bookTitle: string;
  dueDate: string;
}

export class EmailService {
  private static instance: EmailService;
  private apiKey: string = "";
  private senderEmail: string = "";
  private senderName: string = "";

  private constructor() {
    // Load settings from localStorage
    if (typeof window !== "undefined") {
      const settings = localStorage.getItem("emailSettings");
      if (settings) {
        const parsed = JSON.parse(settings);
        this.apiKey = parsed.gmailApiKey || "";
        this.senderEmail = parsed.senderEmail || "";
        this.senderName = parsed.senderName || "CampusReads Library";
      }
    }
  }

  static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  configure(apiKey: string, senderEmail: string, senderName: string) {
    this.apiKey = apiKey;
    this.senderEmail = senderEmail;
    this.senderName = senderName;
  }

  private async sendEmail(template: EmailTemplate): Promise<boolean> {
    // In a real implementation, this would call the Gmail API
    // For demo purposes, we'll simulate the email sending
    console.log("Sending email:", {
      from: `${this.senderName} <${this.senderEmail}>`,
      to: template.to,
      subject: template.subject,
      body: template.body,
    });

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Return success
    return true;
  }

  private replaceTemplateVariables(template: string, data: NotificationData): string {
    return template
      .replace(/\{\{studentName\}\}/g, data.studentName)
      .replace(/\{\{bookTitle\}\}/g, data.bookTitle)
      .replace(/\{\{dueDate\}\}/g, data.dueDate);
  }

  async sendDueReminder(data: NotificationData): Promise<boolean> {
    let template = "Dear {{studentName}},\n\nThis is a reminder that your borrowed book \"{{bookTitle}}\" is due on {{dueDate}}.\n\nPlease return it on time to avoid late fees.\n\nThank you,\nCampusReads Library";

    // Load custom template if available
    if (typeof window !== "undefined") {
      const templates = localStorage.getItem("emailTemplates");
      if (templates) {
        const parsed = JSON.parse(templates);
        template = parsed.dueReminder || template;
      }
    }

    const emailBody = this.replaceTemplateVariables(template, data);

    return this.sendEmail({
      to: data.studentEmail,
      subject: `Book Due Date Reminder: ${data.bookTitle}`,
      body: emailBody,
    });
  }

  async sendOverdueNotice(data: NotificationData): Promise<boolean> {
    let template = "Dear {{studentName}},\n\nYour borrowed book \"{{bookTitle}}\" was due on {{dueDate}} and is now overdue.\n\nPlease return it as soon as possible. Late fees may apply.\n\nThank you,\nCampusReads Library";

    // Load custom template if available
    if (typeof window !== "undefined") {
      const templates = localStorage.getItem("emailTemplates");
      if (templates) {
        const parsed = JSON.parse(templates);
        template = parsed.overdueNotice || template;
      }
    }

    const emailBody = this.replaceTemplateVariables(template, data);

    return this.sendEmail({
      to: data.studentEmail,
      subject: `Overdue Book Notice: ${data.bookTitle}`,
      body: emailBody,
    });
  }

  async sendReservationAlert(data: NotificationData): Promise<boolean> {
    const template = `Dear ${data.studentName},\n\nGood news! The book "${data.bookTitle}" you reserved is now available for pickup.\n\nPlease visit the library to collect your book within the next 3 days.\n\nThank you,\nCampusReads Library`;

    return this.sendEmail({
      to: data.studentEmail,
      subject: `Book Ready for Pickup: ${data.bookTitle}`,
      body: template,
    });
  }

  async sendBulkReminders(notifications: NotificationData[]): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const notification of notifications) {
      try {
        const result = await this.sendDueReminder(notification);
        if (result) {
          success++;
        } else {
          failed++;
        }
      } catch (error) {
        failed++;
      }
    }

    return { success, failed };
  }
}

// Export singleton instance
export const emailService = EmailService.getInstance();
