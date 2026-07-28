import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default async function GamesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
