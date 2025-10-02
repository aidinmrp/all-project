import BootstrapClient from '@/components/BootstrapClient';
import Header from '@/components/Header';
import Tostify from '@/components/Tostify';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { AuthProvider } from '@/context/AuthContext';


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider >
          <Header />
          {children}
          
          <Tostify />
          <BootstrapClient />
        </AuthProvider>
      </body>
    </html>
  );
}
