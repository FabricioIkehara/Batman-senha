
import React, { useState, useCallback, useEffect } from 'react';
import { generatePassword } from './utils/passwordGenerator';
import BatIcon from './components/icons/BatIcon';
import CopyIcon from './components/icons/CopyIcon';
import Checkbox from './components/Checkbox';

const App: React.FC = () => {
  const [password, setPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState({ label: '', color: '', level: 0 });

  const calculateStrength = useCallback(() => {
    let score = 0;
    if (passwordLength >= 8) score++;
    if (passwordLength >= 12) score++;
    if (passwordLength >= 16) score++;
    if (includeUppercase) score++;
    if (includeLowercase) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;

    if (score > 5) {
      setStrength({ label: 'Forte', color: 'text-green-500', level: 3 });
    } else if (score > 3) {
      setStrength({ label: 'Média', color: 'text-yellow-400', level: 2 });
    } else {
      setStrength({ label: 'Fraca', color: 'text-red-500', level: 1 });
    }
  }, [passwordLength, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  const handleGeneratePassword = useCallback(() => {
    const options = {
      length: passwordLength,
      uppercase: includeUppercase,
      lowercase: includeLowercase,
      numbers: includeNumbers,
      symbols: includeSymbols,
    };
    if (!options.uppercase && !options.lowercase && !options.numbers && !options.symbols) {
        setPassword("Selecione uma opção");
        return;
    }
    const newPassword = generatePassword(options);
    setPassword(newPassword);
    setCopied(false);
  }, [passwordLength, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);
  
  useEffect(() => {
    calculateStrength();
    handleGeneratePassword();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passwordLength, includeUppercase, includeLowercase, includeNumbers, includeSymbols, calculateStrength]);


  const handleCopyPassword = () => {
    if (password && password !== "Selecione uma opção") {
      navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  const StrengthIndicator: React.FC = () => (
    <div className="flex items-center space-x-2">
      <span className="text-gray-400">FORÇA:</span>
      <span className={`font-bold ${strength.color}`}>{strength.label.toUpperCase()}</span>
      <div className="flex space-x-1">
        <div className={`w-4 h-6 border-2 border-yellow-400 ${strength.level >= 1 ? 'bg-yellow-400' : 'bg-transparent'}`}></div>
        <div className={`w-4 h-6 border-2 border-yellow-400 ${strength.level >= 2 ? 'bg-yellow-400' : 'bg-transparent'}`}></div>
        <div className={`w-4 h-6 border-2 border-yellow-400 ${strength.level >= 3 ? 'bg-yellow-400' : 'bg-transparent'}`}></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-gray-200 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="flex flex-col items-center justify-center mb-8">
            <BatIcon className="h-16 w-auto text-yellow-400 mb-2"/>
            <h1 className="text-2xl font-bold text-yellow-400 tracking-widest">GERADOR BAT-PASS</h1>
        </div>

        <div className="bg-gray-900 p-4 flex justify-between items-center mb-4 border border-gray-700">
          <span className="text-2xl text-white truncate pr-4">{password}</span>
          <button onClick={handleCopyPassword} className="text-yellow-400 hover:text-white transition-colors duration-200">
            {copied ? <span className="text-sm">COPIADO!</span> : <CopyIcon className="w-6 h-6"/>}
          </button>
        </div>

        <div className="bg-gray-900 p-6 border border-gray-700 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="length" className="text-lg">Comprimento da Senha</label>
              <span className="text-2xl text-yellow-400 font-bold">{passwordLength}</span>
            </div>
            <input
              type="range"
              id="length"
              min="8"
              max="32"
              value={passwordLength}
              onChange={(e) => setPasswordLength(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Checkbox
              id="uppercase"
              label="Incluir Maiúsculas (A-Z)"
              checked={includeUppercase}
              onChange={() => setIncludeUppercase(!includeUppercase)}
            />
            <Checkbox
              id="lowercase"
              label="Incluir Minúsculas (a-z)"
              checked={includeLowercase}
              onChange={() => setIncludeLowercase(!includeLowercase)}
            />
            <Checkbox
              id="numbers"
              label="Incluir Números (0-9)"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            <Checkbox
              id="symbols"
              label="Incluir Símbolos (!-$)"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />
          </div>

          <div className="bg-black p-4 flex justify-between items-center mt-4">
            <StrengthIndicator />
          </div>

          <button
            onClick={handleGeneratePassword}
            className="w-full bg-yellow-400 text-black py-4 text-lg font-bold tracking-wider border-2 border-yellow-400 hover:bg-black hover:text-yellow-400 transition-all duration-300 flex items-center justify-center space-x-3"
          >
            <span>GERAR SENHA</span> 
            <BatIcon className="h-6 w-auto" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
