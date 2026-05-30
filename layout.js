
export const metadata = { title: 'Wave Secure AntiCheat' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{background:'#0A0F1C',color:'white',fontFamily:'Arial',margin:0}}>
        {children}
      </body>
    </html>
  );
}
