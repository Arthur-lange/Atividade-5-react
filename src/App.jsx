import CardDeUsuario from './Documents/CardDeUsuario';
import './App.css';

function App() {
  return (
    <div className="container-cards">
      <CardDeUsuario
        nome="Arthur Lange"
        email="Arthur@example.com"
        avatarURL="https://via.placeholder.com/100"
      />
      <CardDeUsuario
        nome="ANA"
        email="Ana@example.com"
        avatarURL="https://via.placeholder.com/100"
      />
    </div>
  );
}

export default App;
