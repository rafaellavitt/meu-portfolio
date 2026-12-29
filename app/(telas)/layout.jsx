import TelasShell from '../components/telas/TelasShell';

// Layout só das telas internas: o grupo (telas) não aparece na URL
// e a página inicial continua com o layout dela.
export default function TelasLayout({ children }) {
  return <TelasShell>{children}</TelasShell>;
}
