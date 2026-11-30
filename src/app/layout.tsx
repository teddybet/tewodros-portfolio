
import type { Metadata } from "next";
import { Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tewodros Tadesse | Data Science & Machine Learning",
    template: "%s | Tewodros Tadesse",
  },

  description:
    "Academic and research portfolio of Tewodros Tadesse, a Data Science student at York University exploring machine learning, applied mathematics, statistical modeling, and scientific computing.",

  applicationName: "Tewodros Tadesse Portfolio",

  authors: [{ name: "Tewodros Tadesse" }],

  creator: "Tewodros Tadesse",

  keywords: [
    "Tewodros Tadesse",
    "Data Science",
    "Machine Learning",
    "Applied Mathematics",
    "Deep Learning",
    "Scientific Computing",
    "Numerical Analysis",
    "Statistical Modeling",
    "Animal-MNIST",
    "York University",
    "Research Portfolio",
    "Python",
    "PyTorch",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Tewodros Tadesse | Research & Computational Science",
    description:
      "Exploring machine learning, applied mathematics, and scientific computing through experimental research and computational projects.",
    type: "website",
    locale: "en_CA",
    siteName: "Tewodros Tadesse",
  },

  twitter: {
    card: "summary",
    title: "Tewodros Tadesse | Research Portfolio",
    description:
      "Machine learning, applied mathematics, and computational research.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
