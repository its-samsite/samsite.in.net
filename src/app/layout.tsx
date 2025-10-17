import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import CustomLayout from "@/layout-provider";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "SAMSite - Business Management Tools & Dev Solutions",
  description:
    "Transform your business with custom websites, powerful management tools, developer solutions, and intelligent automation. 24/7 tech support included.",
  keywords: [
    "business management tools",
    "web development services",
    "developer tools",
    "automation solutions",
    "tech support",
    "custom websites",
    "dev tools",
    "business automation",
    "full-stack development",
    "DevOps solutions",
  ],
  authors: [{ name: "SAMSite" }],
  creator: "SAMSite",
  publisher: "SAMSite",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://samsite.com",
    siteName: "SAMSite",
    title: "SAMSite - Business Management Tools & Dev Solutions",
    description:
      "Transform your business with custom websites, powerful management tools, developer solutions, and intelligent automation. 24/7 tech support included.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SAMSite - Business Management & Dev Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAMSite - Business Management Tools & Dev Solutions",
    description:
      "Transform your business with custom websites, powerful management tools, developer solutions, and intelligent automation.",
    images: ["/twitter-image.png"],
    creator: "@samsite",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function() {
                  try {
                    const savedTheme = localStorage.getItem('theme') || 'dark';
                    const root = document.documentElement;
                    
                    root.classList.remove('light', 'dark');
                    
                    let shouldBeDark = false;
                    
                    if (savedTheme === 'dark') {
                      shouldBeDark = true;
                    } else if (savedTheme === 'light') {
                      shouldBeDark = false;
                    } else {
                      shouldBeDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    }
                    
                    if (shouldBeDark) {
                      root.classList.add('dark');
                    } else {
                      root.classList.add('light');
                    }
                    
                    root.style.colorScheme = shouldBeDark ? 'dark' : 'light';
                    
                  } catch (e) {
                    console.error('Theme initialization error:', e);
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  }
                })();
              `,
            }}
          />
          {/* Favicon */}
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link rel="icon" href="/icon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />
          
          {/* Theme Color */}
          <meta name="theme-color" content="#116466" />
          <meta name="msapplication-TileColor" content="#2C3531" />
          
          {/* Preconnect to improve performance */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        </head>
        <body className="bg-[#2C3531] text-[#D1E8E2] antialiased">
          <ThemeProvider defaultTheme="dark" storageKey="samsite-theme">
            <CustomLayout>{children}</CustomLayout>
            <Toaster
              position="top-center"
              reverseOrder={false}
              toastOptions={{
                duration: 4000,
                className:
                  "bg-[#2C3531] text-[#D1E8E2] border border-[#116466]",
                style: {
                  background: "#2C3531",
                  color: "#D1E8E2",
                  borderColor: "#116466",
                },
                success: {
                  iconTheme: {
                    primary: "#D9B08C",
                    secondary: "#2C3531",
                  },
                  style: {
                    border: "1px solid #D9B08C",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#FF6B6B",
                    secondary: "#2C3531",
                  },
                  style: {
                    border: "1px solid #FF6B6B",
                  },
                },
                loading: {
                  iconTheme: {
                    primary: "#116466",
                    secondary: "#D1E8E2",
                  },
                },
              }}
            />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
