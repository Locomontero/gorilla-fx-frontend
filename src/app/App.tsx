import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Label } from "./components/ui/label";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Building2, TrendingUp, Search, DollarSign, ArrowRightLeft, Shield, Zap, Globe, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import gorillaBackground from "../assets/gorilla.png";
import { SobrePage } from "./components/SobrePage";
import { UserArea } from "./components/UserArea";
import { AdminArea } from "./components/AdminArea";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { validarCPF, validarCNPJ, validarEmail, formatarCPF, formatarCNPJ, formatarTelefone } from "./utils/validators";
import { countries } from "./utils/countries";

// Mock service functions (replace with real API calls)
const createAccount = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: { id: `ACC-${Math.random().toString(36).substr(2, 9)}` } });
    }, 500);
  });
};

const createReceipt = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: { success: true } });
    }, 500);
  });
};

const getAccountById = async (id: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          id,
          name: "Patrick Monteiro",
          email: "patrick.monteiro@gorillacode.com.br",
          baseCurrency: "USD",
          balance: 55750.00
        }
      });
    }, 500);
  });
};

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [showAbout, setShowAbout] = useState(false);
  const [accountId, setAccountId] = useState("");
  const [loading, setLoading] = useState(false);

  // Form states for new account (NEW VERSION)
  const [name, setName] = useState("");
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("BR");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [baseCurrency, setBaseCurrency] = useState("BRL");

  // Store created accounts (simulate database)
  const [createdAccounts, setCreatedAccounts] = useState<string[]>([]);

  // Currency data states
  const [dolarData, setDolarData] = useState<{ time: string; valor: number }[]>([]);
  const [euroData, setEuroData] = useState<{ time: string; valor: number }[]>([]);
  const [gbpData, setGbpData] = useState<{ time: string; valor: number }[]>([]);
  const [rubData, setRubData] = useState<{ time: string; valor: number }[]>([]);
  const [cnyData, setCnyData] = useState<{ time: string; valor: number }[]>([]);
  const [sgdData, setSgdData] = useState<{ time: string; valor: number }[]>([]);

  const [currentDolarPrice, setCurrentDolarPrice] = useState("...");
  const [currentEuroPrice, setCurrentEuroPrice] = useState("...");
  const [currentGbpPrice, setCurrentGbpPrice] = useState("...");
  const [currentRubPrice, setCurrentRubPrice] = useState("...");
  const [currentCnyPrice, setCurrentCnyPrice] = useState("...");
  const [currentSgdPrice, setCurrentSgdPrice] = useState("...");

  const [dolarVariation, setDolarVariation] = useState("0.00");
  const [euroVariation, setEuroVariation] = useState("0.00");
  const [gbpVariation, setGbpVariation] = useState("0.00");
  const [rubVariation, setRubVariation] = useState("0.00");
  const [cnyVariation, setCnyVariation] = useState("0.00");
  const [sgdVariation, setSgdVariation] = useState("0.00");

  const [loadingRates, setLoadingRates] = useState(true);

  // Form states for receipt
  const [originAmount, setOriginAmount] = useState("");
  const [originCurrency, setOriginCurrency] = useState("USD");
  const [exchangeRate, setExchangeRate] = useState("");
  const [partner, setPartner] = useState("SWIFT");

  // Handle country change and auto-update currency
  const handleCountryChange = (countryCode: string) => {
    setSelectedCountry(countryCode);
    const country = countries.find(c => c.code === countryCode);
    if (country) {
      setBaseCurrency(country.currency);
    }
  };

  // Handle CPF/CNPJ input with formatting
  const handleCpfCnpjChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 11) {
      setCpfCnpj(formatarCPF(value));
    } else {
      setCpfCnpj(formatarCNPJ(value));
    }
  };

  // Handle phone number input (only numbers)
  const handlePhoneChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    setPhoneNumber(formatarTelefone(cleaned));
  };

  // Fetch real currency data from AwesomeAPI
  useEffect(() => {
    const fetchCurrencyData = async () => {
      try {
        setLoadingRates(true);

        // Fetch historical data for USD (last 8 data points)
        const usdResponse = await fetch('https://economia.awesomeapi.com.br/json/daily/USD-BRL/8');
        const usdHistorical = await usdResponse.json();

        // Fetch historical data for EUR (last 8 data points)
        const eurResponse = await fetch('https://economia.awesomeapi.com.br/json/daily/EUR-BRL/8');
        const eurHistorical = await eurResponse.json();

        // Fetch historical data for GBP (last 8 data points)
        const gbpResponse = await fetch('https://economia.awesomeapi.com.br/json/daily/GBP-BRL/8');
        const gbpHistorical = await gbpResponse.json();

        // Fetch historical data for RUB (last 8 data points)
        const rubResponse = await fetch('https://economia.awesomeapi.com.br/json/daily/RUB-BRL/8');
        const rubHistorical = await rubResponse.json();

        // Fetch historical data for CNY (last 8 data points)
        const cnyResponse = await fetch('https://economia.awesomeapi.com.br/json/daily/CNY-BRL/8');
        const cnyHistorical = await cnyResponse.json();

        // Fetch historical data for SGD (last 8 data points)
        const sgdResponse = await fetch('https://economia.awesomeapi.com.br/json/daily/SGD-BRL/8');
        const sgdHistorical = await sgdResponse.json();

        // Process USD data
        if (usdHistorical && usdHistorical.length > 0) {
          const usdChartData = usdHistorical.reverse().map((item: any, index: number) => ({
            time: new Date(parseInt(item.timestamp) * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            valor: parseFloat(item.bid)
          }));
          setDolarData(usdChartData);

          const currentUsd = parseFloat(usdHistorical[usdHistorical.length - 1].bid);
          const previousUsd = parseFloat(usdHistorical[0].bid);
          const variation = ((currentUsd - previousUsd) / previousUsd) * 100;

          setCurrentDolarPrice(currentUsd.toFixed(2));
          setDolarVariation(variation.toFixed(2));
        }

        // Process EUR data
        if (eurHistorical && eurHistorical.length > 0) {
          const eurChartData = eurHistorical.reverse().map((item: any, index: number) => ({
            time: new Date(parseInt(item.timestamp) * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            valor: parseFloat(item.bid)
          }));
          setEuroData(eurChartData);

          const currentEur = parseFloat(eurHistorical[eurHistorical.length - 1].bid);
          const previousEur = parseFloat(eurHistorical[0].bid);
          const variation = ((currentEur - previousEur) / previousEur) * 100;

          setCurrentEuroPrice(currentEur.toFixed(2));
          setEuroVariation(variation.toFixed(2));
        }

        // Process GBP data
        if (gbpHistorical && gbpHistorical.length > 0) {
          const gbpChartData = gbpHistorical.reverse().map((item: any, index: number) => ({
            time: new Date(parseInt(item.timestamp) * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            valor: parseFloat(item.bid)
          }));
          setGbpData(gbpChartData);

          const currentGbp = parseFloat(gbpHistorical[gbpHistorical.length - 1].bid);
          const previousGbp = parseFloat(gbpHistorical[0].bid);
          const variation = ((currentGbp - previousGbp) / previousGbp) * 100;

          setCurrentGbpPrice(currentGbp.toFixed(2));
          setGbpVariation(variation.toFixed(2));
        }

        // Process RUB data
        if (rubHistorical && rubHistorical.length > 0) {
          const rubChartData = rubHistorical.reverse().map((item: any, index: number) => ({
            time: new Date(parseInt(item.timestamp) * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            valor: parseFloat(item.bid)
          }));
          setRubData(rubChartData);

          const currentRub = parseFloat(rubHistorical[rubHistorical.length - 1].bid);
          const previousRub = parseFloat(rubHistorical[0].bid);
          const variation = ((currentRub - previousRub) / previousRub) * 100;

          setCurrentRubPrice(currentRub.toFixed(2));
          setRubVariation(variation.toFixed(2));
        }

        // Process CNY data
        if (cnyHistorical && cnyHistorical.length > 0) {
          const cnyChartData = cnyHistorical.reverse().map((item: any, index: number) => ({
            time: new Date(parseInt(item.timestamp) * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            valor: parseFloat(item.bid)
          }));
          setCnyData(cnyChartData);

          const currentCny = parseFloat(cnyHistorical[cnyHistorical.length - 1].bid);
          const previousCny = parseFloat(cnyHistorical[0].bid);
          const variation = ((currentCny - previousCny) / previousCny) * 100;

          setCurrentCnyPrice(currentCny.toFixed(2));
          setCnyVariation(variation.toFixed(2));
        }

        // Process SGD data
        if (sgdHistorical && sgdHistorical.length > 0) {
          const sgdChartData = sgdHistorical.reverse().map((item: any, index: number) => ({
            time: new Date(parseInt(item.timestamp) * 1000).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
            valor: parseFloat(item.bid)
          }));
          setSgdData(sgdChartData);

          const currentSgd = parseFloat(sgdHistorical[sgdHistorical.length - 1].bid);
          const previousSgd = parseFloat(sgdHistorical[0].bid);
          const variation = ((currentSgd - previousSgd) / previousSgd) * 100;

          setCurrentSgdPrice(currentSgd.toFixed(2));
          setSgdVariation(variation.toFixed(2));
        }

      } catch (error) {
        console.error('Erro ao buscar dados de câmbio:', error);
        toast.error('Erro ao carregar cotações. Usando dados de demonstração.');
        // Fallback to mock data if API fails
        setDolarData([
          { time: '09:00', valor: 5.15 },
          { time: '10:00', valor: 5.18 },
          { time: '11:00', valor: 5.16 },
          { time: '12:00', valor: 5.20 },
          { time: '13:00', valor: 5.22 },
          { time: '14:00', valor: 5.19 },
          { time: '15:00', valor: 5.24 },
          { time: '16:00', valor: 5.26 },
        ]);
        setEuroData([
          { time: '09:00', valor: 5.45 },
          { time: '10:00', valor: 5.48 },
          { time: '11:00', valor: 5.50 },
          { time: '12:00', valor: 5.47 },
          { time: '13:00', valor: 5.52 },
          { time: '14:00', valor: 5.55 },
          { time: '15:00', valor: 5.53 },
          { time: '16:00', valor: 5.58 },
        ]);
        setGbpData([
          { time: '09:00', valor: 6.15 },
          { time: '10:00', valor: 6.18 },
          { time: '11:00', valor: 6.16 },
          { time: '12:00', valor: 6.20 },
          { time: '13:00', valor: 6.22 },
          { time: '14:00', valor: 6.19 },
          { time: '15:00', valor: 6.24 },
          { time: '16:00', valor: 6.26 },
        ]);
        setRubData([
          { time: '09:00', valor: 0.07 },
          { time: '10:00', valor: 0.08 },
          { time: '11:00', valor: 0.06 },
          { time: '12:00', valor: 0.09 },
          { time: '13:00', valor: 0.10 },
          { time: '14:00', valor: 0.07 },
          { time: '15:00', valor: 0.08 },
          { time: '16:00', valor: 0.09 },
        ]);
        setCnyData([
          { time: '09:00', valor: 0.75 },
          { time: '10:00', valor: 0.78 },
          { time: '11:00', valor: 0.76 },
          { time: '12:00', valor: 0.80 },
          { time: '13:00', valor: 0.82 },
          { time: '14:00', valor: 0.79 },
          { time: '15:00', valor: 0.84 },
          { time: '16:00', valor: 0.86 },
        ]);
        setSgdData([
          { time: '09:00', valor: 3.55 },
          { time: '10:00', valor: 3.58 },
          { time: '11:00', valor: 3.50 },
          { time: '12:00', valor: 3.47 },
          { time: '13:00', valor: 3.52 },
          { time: '14:00', valor: 3.55 },
          { time: '15:00', valor: 3.53 },
          { time: '16:00', valor: 3.58 },
        ]);
        setCurrentDolarPrice("5.26");
        setCurrentEuroPrice("5.58");
        setDolarVariation("2.14");
        setEuroVariation("2.38");
        setCurrentGbpPrice("6.26");
        setGbpVariation("2.14");
        setCurrentRubPrice("0.09");
        setRubVariation("2.38");
        setCurrentCnyPrice("0.86");
        setCnyVariation("2.14");
        setCurrentSgdPrice("3.58");
        setSgdVariation("2.14");
      } finally {
        setLoadingRates(false);
      }
    };

    fetchCurrencyData();

    // Refresh data every 5 minutes
    const interval = setInterval(fetchCurrencyData, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const criarConta = async () => {
    // Validation: Check if all fields are filled
    if (!name.trim()) {
      toast.error("Dados faltantes: Nome Completo é obrigatório");
      return;
    }

    if (!cpfCnpj.trim()) {
      toast.error("Dados faltantes: CPF ou CNPJ é obrigatório");
      return;
    }

    if (!email.trim()) {
      toast.error("Dados faltantes: Email é obrigatório");
      return;
    }

    if (!phoneNumber.trim()) {
      toast.error("Dados faltantes: Telefone é obrigatório");
      return;
    }

    // Validate CPF or CNPJ
    const cleanedCpfCnpj = cpfCnpj.replace(/\D/g, '');
    let isValid = false;

    if (cleanedCpfCnpj.length === 11) {
      isValid = validarCPF(cleanedCpfCnpj);
      if (!isValid) {
        toast.error("CPF inválido! Verifique os dados e tente novamente.");
        return;
      }
    } else if (cleanedCpfCnpj.length === 14) {
      isValid = validarCNPJ(cleanedCpfCnpj);
      if (!isValid) {
        toast.error("CNPJ inválido! Verifique os dados e tente novamente.");
        return;
      }
    } else {
      toast.error("CPF deve ter 11 dígitos ou CNPJ deve ter 14 dígitos");
      return;
    }

    // Validate email
    if (!validarEmail(email)) {
      toast.error("Email inválido! Certifique-se de incluir @ no endereço de email.");
      return;
    }

    // Validate phone (only numbers)
    const cleanedPhone = phoneNumber.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      toast.error("Telefone inválido! Deve conter pelo menos 10 dígitos.");
      return;
    }

    // Check if account already exists (CPF/CNPJ)
    if (createdAccounts.includes(cleanedCpfCnpj)) {
      toast.error("Conta já cadastrada! Este CPF/CNPJ já possui uma conta no sistema.");
      return;
    }

    setLoading(true);
    try {
      const response: any = await createAccount({
        name,
        cpfCnpj,
        email,
        selectedCountry,
        phoneNumber,
        baseCurrency
      });
      toast.success(`Conta criada com sucesso! ID: ${response.data.id}`);
      setAccountId(response.data.id);
      // Clear form
      setName("");
      setCpfCnpj("");
      setEmail("");
      setSelectedCountry("BR");
      setPhoneNumber("");
      setBaseCurrency("BRL");
      // Add to created accounts
      setCreatedAccounts([...createdAccounts, response.data.id]);
    } catch (error) {
      toast.error("Erro ao criar conta");
    } finally {
      setLoading(false);
    }
  };

  const receberPagamento = async () => {
    if (!accountId || !originAmount || !exchangeRate) {
      toast.error("Preencha todos os campos");
      return;
    }

    setLoading(true);
    try {
      await createReceipt({
        accountId,
        originAmount: parseFloat(originAmount),
        originCurrency,
        exchangeRate: parseFloat(exchangeRate),
        partner
      });
      toast.success("Pagamento recebido com sucesso!");
      // Clear receipt form
      setOriginAmount("");
      setExchangeRate("");
    } catch (error) {
      toast.error("Erro ao processar pagamento");
    } finally {
      setLoading(false);
    }
  };

  const buscarConta = async () => {
    if (!accountId) {
      toast.error("Insira um ID de conta");
      return;
    }

    setLoading(true);
    try {
      const response: any = await getAccountById(accountId);
      console.log(response.data);
      toast.success("Dados da conta carregados no console");
    } catch (error) {
      toast.error("Erro ao buscar conta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Main Application */}
      <div className="min-h-screen bg-gradient-to-br from-neutral-700 via-neutral-600 to-neutral-700 relative overflow-hidden">
        {/* Gorilla Watermark */}
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
          <img
            src={gorillaBackground}
            alt="Gorilla King"
            className="w-[1100px] h-[1100px] object-cover opacity-[0.22]"
          />
        </div>

        {/* Header */}
        <header className="border-b border-neutral-500/30 bg-neutral-800/60 backdrop-blur-sm relative z-10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">GORILLA Cambio FX</h1>
                <p className="text-sm text-neutral-300">Sistema de Gestão Cambial</p>
              </div>
              <div className="ml-auto flex gap-2">
                <Badge variant="outline" className="border-emerald-500/50 text-emerald-400">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Online
                </Badge>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content with Tabs */}
        <main className="container mx-auto px-4 py-8 relative z-10">
          <Tabs value={activeTab} onValueChange={(value) => {
            setActiveTab(value);
            if (value === "home") setShowAbout(false);
          }} className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 bg-neutral-800/70 border border-neutral-500/30">
              <TabsTrigger value="home" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                Início
              </TabsTrigger>
              <TabsTrigger value="usuario" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                Área do Usuário
              </TabsTrigger>
              <TabsTrigger value="sobre" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                Sobre
              </TabsTrigger>
              <TabsTrigger value="sistema" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                Administrativo
              </TabsTrigger>
            </TabsList>

            {/* Home Tab */}
            <TabsContent value="home" className="mt-6 space-y-8">
              {/* Hero Section */}
              <div className="max-w-4xl mx-auto">
                <div className="space-y-6 text-center">
                  <div className="space-y-4">
                    <h2 className="text-5xl font-bold text-white leading-tight">
                      Câmbio com a <span className="text-emerald-400">Força</span> de um Gorila
                    </h2>
                    <p className="text-xl text-neutral-300">
                      Taxas competitivas, segurança absoluta e agilidade incomparável para suas operações cambiais
                    </p>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={() => setActiveTab("sistema")}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-6 text-lg"
                    >
                      Acessar Sistema
                      <ArrowRightLeft className="w-5 h-5 ml-2" />
                    </Button>
                    <Button
                      onClick={() => setActiveTab("sobre")}
                      variant="outline"
                      className="border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 px-8 py-6 text-lg"
                    >
                      Saiba Mais
                    </Button>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-lg bg-emerald-500/10">
                        <Shield className="w-6 h-6 text-emerald-500" />
                      </div>
                      <CardTitle className="text-white">Segurança Total</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-300">
                      Suas transações protegidas com criptografia de ponta e conformidade total com regulamentações internacionais
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-lg bg-emerald-500/10">
                        <Zap className="w-6 h-6 text-emerald-500" />
                      </div>
                      <CardTitle className="text-white">Rapidez Incomparável</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-300">
                      Processamento instantâneo de operações cambiais com as melhores taxas do mercado
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-lg bg-emerald-500/10">
                        <Globe className="w-6 h-6 text-emerald-500" />
                      </div>
                      <CardTitle className="text-white">Alcance Global</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-neutral-300">
                      Opere com mais de 50 moedas internacionais e parceiros em todos os continentes
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Currency Charts */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Dólar Chart */}
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <img
                            src="https://flagcdn.com/w40/us.png"
                            alt="USA Flag"
                            className="w-8 h-6 object-cover rounded shadow-md"
                          />
                          Dólar Americano
                        </CardTitle>
                        <CardDescription className="text-neutral-300">USD/BRL - Hoje</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {loadingRates ? "..." : `R$ ${currentDolarPrice}`}
                        </p>
                        <div className={`flex items-center gap-1 ${parseFloat(dolarVariation) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          <ArrowUpRight className="w-4 h-4" />
                          <span className="text-sm">{parseFloat(dolarVariation) >= 0 ? '+' : ''}{dolarVariation}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loadingRates || dolarData.length === 0 ? (
                      <div className="h-[150px] flex items-center justify-center text-neutral-400">
                        Carregando dados...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={dolarData}>
                          <defs>
                            <linearGradient id="colorDolar" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                          <XAxis dataKey="time" stroke="#a3a3a3" style={{ fontSize: '10px' }} />
                          <YAxis stroke="#a3a3a3" domain={['dataMin - 0.05', 'dataMax + 0.05']} style={{ fontSize: '10px' }} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px', fontSize: '12px' }}
                            labelStyle={{ color: '#a3a3a3' }}
                          />
                          <Area type="monotone" dataKey="valor" stroke="#10b981" fillOpacity={1} fill="url(#colorDolar)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                {/* Euro Chart */}
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <img
                            src="https://flagcdn.com/w40/eu.png"
                            alt="EU Flag"
                            className="w-8 h-6 object-cover rounded shadow-md"
                          />
                          Euro
                        </CardTitle>
                        <CardDescription className="text-neutral-300">EUR/BRL - Hoje</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {loadingRates ? "..." : `R$ ${currentEuroPrice}`}
                        </p>
                        <div className={`flex items-center gap-1 ${parseFloat(euroVariation) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          <ArrowUpRight className="w-4 h-4" />
                          <span className="text-sm">{parseFloat(euroVariation) >= 0 ? '+' : ''}{euroVariation}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loadingRates || euroData.length === 0 ? (
                      <div className="h-[150px] flex items-center justify-center text-neutral-400">
                        Carregando dados...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={euroData}>
                          <defs>
                            <linearGradient id="colorEuro" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                          <XAxis dataKey="time" stroke="#a3a3a3" style={{ fontSize: '10px' }} />
                          <YAxis stroke="#a3a3a3" domain={['dataMin - 0.05', 'dataMax + 0.05']} style={{ fontSize: '10px' }} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px', fontSize: '12px' }}
                            labelStyle={{ color: '#a3a3a3' }}
                          />
                          <Area type="monotone" dataKey="valor" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEuro)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                {/* Libra Esterlina Chart */}
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <img
                            src="https://flagcdn.com/w40/gb.png"
                            alt="UK Flag"
                            className="w-8 h-6 object-cover rounded shadow-md"
                          />
                          Libra Esterlina
                        </CardTitle>
                        <CardDescription className="text-neutral-300">GBP/BRL - Hoje</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {loadingRates ? "..." : `R$ ${currentGbpPrice}`}
                        </p>
                        <div className={`flex items-center gap-1 ${parseFloat(gbpVariation) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          <ArrowUpRight className="w-4 h-4" />
                          <span className="text-sm">{parseFloat(gbpVariation) >= 0 ? '+' : ''}{gbpVariation}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loadingRates || gbpData.length === 0 ? (
                      <div className="h-[150px] flex items-center justify-center text-neutral-400">
                        Carregando dados...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={gbpData}>
                          <defs>
                            <linearGradient id="colorGbp" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                          <XAxis dataKey="time" stroke="#a3a3a3" style={{ fontSize: '10px' }} />
                          <YAxis stroke="#a3a3a3" domain={['dataMin - 0.05', 'dataMax + 0.05']} style={{ fontSize: '10px' }} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px', fontSize: '12px' }}
                            labelStyle={{ color: '#a3a3a3' }}
                          />
                          <Area type="monotone" dataKey="valor" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorGbp)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                {/* Rublo Russo Chart */}
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <img
                            src="https://flagcdn.com/w40/ru.png"
                            alt="Russia Flag"
                            className="w-8 h-6 object-cover rounded shadow-md"
                          />
                          Rublo Russo
                        </CardTitle>
                        <CardDescription className="text-neutral-300">RUB/BRL - Hoje</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {loadingRates ? "..." : `R$ ${currentRubPrice}`}
                        </p>
                        <div className={`flex items-center gap-1 ${parseFloat(rubVariation) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          <ArrowUpRight className="w-4 h-4" />
                          <span className="text-sm">{parseFloat(rubVariation) >= 0 ? '+' : ''}{rubVariation}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loadingRates || rubData.length === 0 ? (
                      <div className="h-[150px] flex items-center justify-center text-neutral-400">
                        Carregando dados...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={rubData}>
                          <defs>
                            <linearGradient id="colorRub" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                          <XAxis dataKey="time" stroke="#a3a3a3" style={{ fontSize: '10px' }} />
                          <YAxis stroke="#a3a3a3" domain={['dataMin - 0.01', 'dataMax + 0.01']} style={{ fontSize: '10px' }} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px', fontSize: '12px' }}
                            labelStyle={{ color: '#a3a3a3' }}
                          />
                          <Area type="monotone" dataKey="valor" stroke="#ef4444" fillOpacity={1} fill="url(#colorRub)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                {/* Yuan Chinês Chart */}
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <img
                            src="https://flagcdn.com/w40/cn.png"
                            alt="China Flag"
                            className="w-8 h-6 object-cover rounded shadow-md"
                          />
                          Yuan Chinês
                        </CardTitle>
                        <CardDescription className="text-neutral-300">CNY/BRL - Hoje</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {loadingRates ? "..." : `R$ ${currentCnyPrice}`}
                        </p>
                        <div className={`flex items-center gap-1 ${parseFloat(cnyVariation) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          <ArrowUpRight className="w-4 h-4" />
                          <span className="text-sm">{parseFloat(cnyVariation) >= 0 ? '+' : ''}{cnyVariation}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loadingRates || cnyData.length === 0 ? (
                      <div className="h-[150px] flex items-center justify-center text-neutral-400">
                        Carregando dados...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={cnyData}>
                          <defs>
                            <linearGradient id="colorCny" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                          <XAxis dataKey="time" stroke="#a3a3a3" style={{ fontSize: '10px' }} />
                          <YAxis stroke="#a3a3a3" domain={['dataMin - 0.05', 'dataMax + 0.05']} style={{ fontSize: '10px' }} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px', fontSize: '12px' }}
                            labelStyle={{ color: '#a3a3a3' }}
                          />
                          <Area type="monotone" dataKey="valor" stroke="#f59e0b" fillOpacity={1} fill="url(#colorCny)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                {/* Dólar de Singapura Chart */}
                <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <img
                            src="https://flagcdn.com/w40/sg.png"
                            alt="Singapore Flag"
                            className="w-8 h-6 object-cover rounded shadow-md"
                          />
                          Dólar Singapura
                        </CardTitle>
                        <CardDescription className="text-neutral-300">SGD/BRL - Hoje</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {loadingRates ? "..." : `R$ ${currentSgdPrice}`}
                        </p>
                        <div className={`flex items-center gap-1 ${parseFloat(sgdVariation) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          <ArrowUpRight className="w-4 h-4" />
                          <span className="text-sm">{parseFloat(sgdVariation) >= 0 ? '+' : ''}{sgdVariation}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {loadingRates || sgdData.length === 0 ? (
                      <div className="h-[150px] flex items-center justify-center text-neutral-400">
                        Carregando dados...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={150}>
                        <AreaChart data={sgdData}>
                          <defs>
                            <linearGradient id="colorSgd" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                          <XAxis dataKey="time" stroke="#a3a3a3" style={{ fontSize: '10px' }} />
                          <YAxis stroke="#a3a3a3" domain={['dataMin - 0.05', 'dataMax + 0.05']} style={{ fontSize: '10px' }} />
                          <Tooltip
                            contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px', fontSize: '12px' }}
                            labelStyle={{ color: '#a3a3a3' }}
                          />
                          <Area type="monotone" dataKey="valor" stroke="#ec4899" fillOpacity={1} fill="url(#colorSgd)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Stats */}
              <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-4 gap-8">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-emerald-400">R$ 2.5B+</p>
                      <p className="text-neutral-300 mt-2">Volume Transacionado</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-emerald-400">50+</p>
                      <p className="text-neutral-300 mt-2">Moedas Disponíveis</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-emerald-400">10k+</p>
                      <p className="text-neutral-300 mt-2">Clientes Ativos</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold text-emerald-400">24/7</p>
                      <p className="text-neutral-300 mt-2">Suporte Disponível</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Área do Usuário Tab */}
            <TabsContent value="usuario" className="mt-6">
              <UserArea />
            </TabsContent>

            {/* Sobre Tab */}
            <TabsContent value="sobre" className="mt-6">
              <SobrePage onNavigateToSystem={() => setActiveTab("sistema")} />
            </TabsContent>

            {/* Sistema Tab */}
            <TabsContent value="sistema" className="mt-6">
              <AdminArea />
            </TabsContent>
          </Tabs>

          {/* Footer Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-400">
              GORILLA Cambio FX - Sistema de Câmbio Profissional
            </p>
          </div>
        </main>
      </div>
    </>
  );
}