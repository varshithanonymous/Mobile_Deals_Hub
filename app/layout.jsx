export const metadata = {
  title: "Mobile Deals Hub | Best Smartphone Deals Online",
  description: "Discover unbeatable deals on the latest smartphones. Shop top brands like Apple and Samsung with exclusive discounts and fast delivery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}