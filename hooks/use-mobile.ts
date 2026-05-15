import * as React from "react";

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    // 1. Fungsi buat ngecek lebar layar
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // 2. Cek pas pertama kali halaman dibuka
    checkIsMobile();

    // 3. Pas layar ditarik (resize), jalankan fungsi cek lagi
    window.addEventListener("resize", checkIsMobile);

    // 4. Bersihin "sampah" pas komponen gak dipake lagi
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  return isMobile;
}
