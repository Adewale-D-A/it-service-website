import NavMenu from "@/components/layout/nav-menu";
import FooterMenu from "@/components/layout/footer-menu";
import Loading from "../loading";

export default function RootLayoutTwo({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className={`bg-custom-gradient`}>
      <NavMenu />
      {children}
      <FooterMenu />
    </main>
  );
}
