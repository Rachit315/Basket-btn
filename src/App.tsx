import { TicketButton } from './components/TicketButton';

export default function App() {
  return (
    <div
      style={{
        backgroundColor: '#0A0A0A',
        boxSizing: 'border-box',
        fontSynthesis: 'none',
        MozOsxFontSmoothing: 'grayscale',
        overflow: 'clip',
        position: 'relative',
        WebkitFontSmoothing: 'antialiased',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <TicketButton
        text="Enter the Game"
        onClick={() => console.log("Enter the Game clicked!")}
      />
    </div>
  );
}
