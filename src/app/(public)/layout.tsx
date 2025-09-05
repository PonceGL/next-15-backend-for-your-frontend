import "../globals.css";
import { Footer, Header } from "@/components/public";
import { getUser } from "@/lib/dal";
import { GoogleAnalytics } from "@next/third-parties/google";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUser();

  console.log("====================================");
  console.log("PublicLayout");
  console.log("user: ", user);
  console.log("====================================");
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}
      <Header />
      {children}
      <Footer />
    </>
  );
}
