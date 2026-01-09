import type { Metadata } from "next";
import { Outfit, Libre_Caslon_Text } from "next/font/google";
import "./globals.css";
import { QuizProvider } from "@/context/QuizContext";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-libre-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MeetingMind AI - Stop Losing Hours in Meetings",
  description: "AI-powered meeting notes that capture everything, extract action items, and sync to your favorite tools. Take the free quiz to discover how much time you're losing.",
  keywords: ["meeting notes", "AI", "productivity", "action items", "meeting summary"],
  openGraph: {
    title: "What's Killing Your Productivity in Meetings?",
    description: "Take our 1-minute quiz to find out how much time you're really losing in meetings.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${libreCaslon.variable} antialiased noise-bg font-sans`}
      >
        <QuizProvider>
          <div className="relative z-10">
            {children}
          </div>
        </QuizProvider>
      </body>
    </html>
  );
}
