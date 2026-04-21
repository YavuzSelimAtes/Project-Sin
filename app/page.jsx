// app/page.jsx
import { redirect } from 'next/navigation';

export default function Home() {
  // Kullanıcı evsahibiyapar.com adresine girdiğinde
  // otomatik olarak evsahibiyapar.com/eviniarabanialirkeniyisiniiste adresine yönlendirilir.
  redirect('/eviniarabanialirkeniyisiniiste');
}