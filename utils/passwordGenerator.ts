
interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const CHARSETS = {
  UPPERCASE: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  LOWERCASE: 'abcdefghijklmnopqrstuvwxyz',
  NUMBERS: '0123456789',
  SYMBOLS: '!@#$%^&*()_+-=[]{}|;:,.<>/?',
};

export const generatePassword = (options: PasswordOptions): string => {
  const { length, uppercase, lowercase, numbers, symbols } = options;
  let charset = '';
  let password = '';

  if (uppercase) {
    charset += CHARSETS.UPPERCASE;
    password += CHARSETS.UPPERCASE[Math.floor(Math.random() * CHARSETS.UPPERCASE.length)];
  }
  if (lowercase) {
    charset += CHARSETS.LOWERCASE;
    password += CHARSETS.LOWERCASE[Math.floor(Math.random() * CHARSETS.LOWERCASE.length)];
  }
  if (numbers) {
    charset += CHARSETS.NUMBERS;
    password += CHARSETS.NUMBERS[Math.floor(Math.random() * CHARSETS.NUMBERS.length)];
  }
  if (symbols) {
    charset += CHARSETS.SYMBOLS;
    password += CHARSETS.SYMBOLS[Math.floor(Math.random() * CHARSETS.SYMBOLS.length)];
  }

  if (charset.length === 0) {
    return '';
  }

  const remainingLength = length - password.length;

  for (let i = 0; i < remainingLength; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  
  // Shuffle the password to ensure guaranteed characters are not always at the beginning
  return password.split('').sort(() => 0.5 - Math.random()).join('');
};
