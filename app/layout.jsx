import './globals.css';

export const metadata = {
  metadataBase: new URL('https://horsepower.ma'),
  title: 'Horsepower.ma — Prix des voitures neuves au Maroc',
  description: 'Tous les prix des voitures neuves au Maroc, essais vidéo en darija, comparatifs et classement prix par cheval.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,600;0,700;0,800;0,900;1,800;1,900&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
