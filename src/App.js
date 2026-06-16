import './App.css';

function App() {
  return (
    <div className="page">
      <div className="card">
        <div className="badge">Tugas Praktikum</div>

        <h1>Deploy Aplikasi React ke Vercel</h1>

        <p className="subtitle">
          Aplikasi web sederhana berbasis React yang disimpan di GitHub
          dan dideploy secara online menggunakan Vercel.
        </p>

        <div className="profile">
          <div className="info-box">
            <span>Nama</span>
            <strong>Hilmy Nuhaqe Hanifudin</strong>
          </div>

          <div className="info-box">
            <span>NIM</span>
            <strong>2403040184</strong>
          </div>
        </div>

        <div className="status">
          <span className="dot"></span>
          Deployment berhasil dan aplikasi dapat diakses secara online.
        </div>
      </div>
    </div>
  );
}

export default App;