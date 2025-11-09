import { Link } from 'react-router'

function Navbar() {
  return (
    <div className='navbar'>
      <Link to="/">
        <p className="text-2xl font-bold text-gradient">Analisar 🚀</p>
      </Link>
      <Link to="/upload" className='primary-button w-fit'>
        Importar currículo
      </Link>
    </div>
  )
}

export default Navbar
