import { Link } from 'react-router-dom';
import Logo from '../../assets/TestifyLogo.png';

export default function LandingHeader() {
  return (
    <header className="bg-white border-b border-gray-100 py-4">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <Link to="/">
          <img src={Logo} alt="logo" className="h-7" />
        </Link>
        
        <div className="flex items-center gap-8">
          <Link to="/dashboard" className="text-sm font-medium text-gray-700">Bosh Sahifa</Link>
          <Link to="/tests" className="text-sm font-medium text-gray-500">Testlar</Link>
          
          {/* Kirish tugmasi AuthPage ga olib boradi */}
          <Link 
            to="/auth" 
            className="bg-black text-white px-6 py-2 rounded-full text-[13px] font-semibold hover:bg-gray-800 transition-all"
          >
            Kirish
          </Link>
        </div>
      </div>
    </header>
  );
}