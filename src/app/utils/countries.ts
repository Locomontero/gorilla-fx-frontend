export interface Country {
  code: string;
  name: string;
  dialCode: string;
  currency: string;
  flag: string;
}

export const countries: Country[] = [
  { code: 'BR', name: 'Brasil', dialCode: '+55', currency: 'BRL', flag: '🇧🇷' },
  { code: 'US', name: 'Estados Unidos', dialCode: '+1', currency: 'USD', flag: '🇺🇸' },
  { code: 'CA', name: 'Canadá', dialCode: '+1', currency: 'CAD', flag: '🇨🇦' },
  { code: 'GB', name: 'Reino Unido', dialCode: '+44', currency: 'GBP', flag: '🇬🇧' },
  { code: 'DE', name: 'Alemanha', dialCode: '+49', currency: 'EUR', flag: '🇩🇪' },
  { code: 'FR', name: 'França', dialCode: '+33', currency: 'EUR', flag: '🇫🇷' },
  { code: 'IT', name: 'Itália', dialCode: '+39', currency: 'EUR', flag: '🇮🇹' },
  { code: 'ES', name: 'Espanha', dialCode: '+34', currency: 'EUR', flag: '🇪🇸' },
  { code: 'PT', name: 'Portugal', dialCode: '+351', currency: 'EUR', flag: '🇵🇹' },
  { code: 'AR', name: 'Argentina', dialCode: '+54', currency: 'ARS', flag: '🇦🇷' },
  { code: 'MX', name: 'México', dialCode: '+52', currency: 'MXN', flag: '🇲🇽' },
  { code: 'CL', name: 'Chile', dialCode: '+56', currency: 'CLP', flag: '🇨🇱' },
  { code: 'CO', name: 'Colômbia', dialCode: '+57', currency: 'COP', flag: '🇨🇴' },
  { code: 'UY', name: 'Uruguai', dialCode: '+598', currency: 'UYU', flag: '🇺🇾' },
  { code: 'PY', name: 'Paraguai', dialCode: '+595', currency: 'PYG', flag: '🇵🇾' },
  { code: 'JP', name: 'Japão', dialCode: '+81', currency: 'JPY', flag: '🇯🇵' },
  { code: 'CN', name: 'China', dialCode: '+86', currency: 'CNY', flag: '🇨🇳' },
  { code: 'AU', name: 'Austrália', dialCode: '+61', currency: 'AUD', flag: '🇦🇺' },
  { code: 'NZ', name: 'Nova Zelândia', dialCode: '+64', currency: 'NZD', flag: '🇳🇿' },
  { code: 'CH', name: 'Suíça', dialCode: '+41', currency: 'CHF', flag: '🇨🇭' },
];
