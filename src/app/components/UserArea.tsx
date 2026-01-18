import { useState } from "react";
import { api, authApi } from "../Axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { User, Lock, Eye, EyeOff, ArrowUpRight, ArrowDownLeft, Calendar, Clock, HelpCircle, CheckCircle2, XCircle, LogOut, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import { UserSignup } from "./UserSignup";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export interface Transaction {
  id: string;
  ledgerAmount: number;
  availableAmount: number;
  transactionType: string;
  currency: string;
  createdAt: string;
  counterparty?: string;
}

const getTxnVisuals = (type: string) => {
  switch (type) {
    case "FX_OUT":
    case "TRANSFER_DEBIT":
      return {
        color: "text-red-400",
        bg: "bg-red-500/10",
        icon: <ArrowUpRight className="w-4 h-4 text-red-500" />,
        labelPrefix: "Para"
      };

    case "FX_IN":
    case "TRANSFER_CREDIT":
      return {
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        icon: <ArrowDownLeft className="w-4 h-4 text-emerald-500" />,
        labelPrefix: "De"
      };

    case "CURRENCY_CONVERSION":
      return {
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        icon: <Calendar className="w-4 h-4 text-amber-500" />,
        labelPrefix: "Conversão"
      };

    default:
      return {
        color: "text-neutral-400",
        bg: "bg-neutral-500/10",
        icon: <HelpCircle className="w-4 h-4 text-neutral-400" />,
        labelPrefix: "Transação"
      };
  }
};

export function UserArea() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Filter states
  const [periodFilter, setPeriodFilter] = useState<"all" | "today" | "week" | "month" | "quarter" | "year" | "custom">("all");
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  // Login states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // User data 
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    accountId: "",
    balance: "",
    currency: ""
  });

  // Transfer states
  const [transferAmount, setTransferAmount] = useState("");
  const [transferCurrency, setTransferCurrency] = useState("BRL");
  const [transferRecipient, setTransferRecipient] = useState("");
  const [transferDescription, setTransferDescription] = useState("");

  // Schedule states
  const [scheduleAmount, setScheduleAmount] = useState("");
  const [scheduleCurrency, setScheduleCurrency] = useState("BRL");
  const [scheduleRecipient, setScheduleRecipient] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleType, setScheduleType] = useState<"send" | "receive">("receive");

  // Mock data for charts
  const receivementsData = [
    { month: "Jul", USD: 12500, EUR: 8300 },
    { month: "Ago", USD: 15200, EUR: 9500 },
    { month: "Set", USD: 18500, EUR: 11200 },
    { month: "Out", USD: 22000, EUR: 13800 },
    { month: "Nov", USD: 19800, EUR: 12500 },
    { month: "Dez", USD: 25000, EUR: 15200 },
    { month: "Jan", USD: 28500, EUR: 17500 }
  ];

  const withdrawalsData = [
    { month: "Jul", valor: 8500 },
    { month: "Ago", valor: 12200 },
    { month: "Set", valor: 9800 },
    { month: "Out", valor: 15000 },
    { month: "Nov", valor: 11500 },
    { month: "Dez", valor: 18000 },
    { month: "Jan", valor: 14200 }
  ];

  // Transactions history (EXTRATO)
  const [transactions, setTransactions] = useState<Transaction[]>([

  ]);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast.error("Por favor, preencha usuário e senha");
      return;
    }
    setLoading(true);

    try {
      const response = await authApi.post("/login", {
        username,
        password,
      });

      localStorage.setItem("token", response.data.token);
      const token = response.data.token;

      // 2️⃣ Pega os dados do BD
      const accountResponse = await authApi.get(`/accounts/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // 3️⃣ Popula userData com o back
      setUserData({
        name: accountResponse.data.name,
        email: accountResponse.data.email ?? accountResponse.data.owner?.email ?? "",
        accountId: accountResponse.data.id,
        balance: accountResponse.data.ledgerBalance,
        currency: accountResponse.data.currency
      });

      // 4️⃣ Histórico de transações (EXTRATO)
      const transactionsResponse = await api.get(
        `/accounts/${accountResponse.data.id}/transactions`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );// Mapeia backend → frontend
      const mappedTransactions: Transaction[] =
        transactionsResponse.data.map((txn: any) => ({
          id: txn.id,
          ledgerAmount: Number(txn.ledgerAmount ?? 0),
          availableAmount: Number(txn.availableAmount ?? 0),
          transactionType: txn.transactionType,
          currency: txn.currency ?? "BRL",
          createdAt: txn.createdAt,
          counterparty: txn.counterparty, // backend já envia o nome
          labelPrefix: ["TRANSFER_DEBIT", "FX_OUT"].includes(txn.transactionType) ? "Para" : "De"
        }));


      setTransactions(mappedTransactions);

      setIsLoggedIn(true);

      toast.success("Login realizado com sucesso!");
    } catch (err) {
      toast.error("Usuário ou senha inválidos");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setUserData({
      name: "",
      email: "",
      accountId: "",
      balance: "",
      currency: "BRL"
    });
    setTransactions([]);
    toast.success("Logout realizado com sucesso");
  };

  const handleTransfer = () => {
    if (!transferAmount || !transferRecipient) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    const amount = parseFloat(transferAmount);
    if (amount <= 0) {
      toast.error("Valor inválido");
      return;
    }

    if (amount > userData.balance) {
      toast.error("Saldo insuficiente");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newTransaction: Transaction = {
        id: `TXN-${Date.now()}`,
        transactionType: "sent",
        amount,
        currency: transferCurrency,
        recipient: transferRecipient,
        date: new Date().toLocaleString('pt-BR'),
        status: "completed"
      };
      setTransactions([newTransaction, ...transactions]);
      setUserData({ ...userData, balance: userData.balance - amount });
      toast.success(`Transferência de ${transferCurrency} ${amount.toFixed(2)} enviada com sucesso!`);
      setTransferAmount("");
      setTransferRecipient("");
      setTransferDescription("");
      setLoading(false);
    }, 1000);
  };

  const handleSchedule = () => {
    if (!scheduleAmount || !scheduleRecipient || !scheduleDate) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    const amount = parseFloat(scheduleAmount);
    if (amount <= 0) {
      toast.error("Valor inválido");
      return;
    }

    const selectedDate = new Date(scheduleDate);
    if (selectedDate < new Date()) {
      toast.error("A data deve ser no futuro");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newTransaction: Transaction = {
        id: `TXN-${Date.now()}`,
        type: "scheduled",
        amount,
        currency: scheduleCurrency,
        recipient: scheduleRecipient,
        date: selectedDate.toLocaleString('pt-BR'),
        status: "pending"
      };
      setTransactions([newTransaction, ...transactions]);
      toast.success(`${scheduleType === 'send' ? 'Transferência' : 'Recebimento'} agendado(a) para ${selectedDate.toLocaleDateString('pt-BR')}`);
      setScheduleAmount("");
      setScheduleRecipient("");
      setScheduleDate("");
      setLoading(false);
    }, 1000);
  };

  const cancelScheduled = (txnId: string) => {
    setTransactions(transactions.map(txn =>
      txn.id === txnId ? { ...txn, status: "cancelled" as const } : txn
    ));
    toast.success("Agendamento cancelado");
  };

  // Filter transactions by period
  const getFilteredTransactions = () => {
    const now = new Date();

    return transactions.filter(txn => {
      const txnDate = new Date(txn.createdAt);

      switch (periodFilter) {
        case "today":
          return txnDate.toDateString() === now.toDateString();

        case "week":
          const weekAgo = new Date(now);
          weekAgo.setDate(weekAgo.getDate() - 7);
          return txnDate >= weekAgo;

        case "month":
          const monthAgo = new Date(now);
          monthAgo.setMonth(monthAgo.getMonth() - 1);
          return txnDate >= monthAgo;

        case "quarter":
          const quarterAgo = new Date(now);
          quarterAgo.setMonth(quarterAgo.getMonth() - 3);
          return txnDate >= quarterAgo;

        case "year":
          const yearAgo = new Date(now);
          yearAgo.setFullYear(yearAgo.getFullYear() - 1);
          return txnDate >= yearAgo;

        case "custom":
          if (!customStartDate && !customEndDate) return true;
          const start = customStartDate ? new Date(customStartDate) : new Date(0);
          const end = customEndDate ? new Date(customEndDate) : new Date();
          return txnDate >= start && txnDate <= end;

        default:
          return true;
      }
    });
  };

  const handleAccountCreated = (accountData: any) => {
    setShowSignup(false);
    setUsername(accountData.email);
  };

  // Show signup screen
  if (showSignup) {
    return <UserSignup onBackToLogin={() => setShowSignup(false)} onAccountCreated={handleAccountCreated} />;
  }

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto mt-12">
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-emerald-500/10">
                <User className="w-12 h-12 text-emerald-500" />
              </div>
            </div>
            <CardTitle className="text-2xl text-white">Área do Usuário</CardTitle>
            <CardDescription className="text-neutral-300">
              Acesse sua conta para gerenciar suas operações cambiais
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-neutral-200">Usuário</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input
                  id="username"
                  placeholder="Use CPF ou CNPJ"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="pl-10 bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-neutral-200">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  className="pl-10 pr-10 bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg"
            >
              {loading ? "Entrando..." : "Entrar"}
            </Button>

            <div className="text-center pt-2">
              <p className="text-sm text-neutral-400 mb-3">
                Não tem uma conta?
                <button
                  onClick={() => setShowSignup(true)}
                  className="text-emerald-400 hover:underline ml-1 font-medium"
                >
                  Criar Conta
                </button>
              </p>
              <p className="text-sm text-neutral-400">
                Esqueceu sua senha? <button className="text-emerald-400 hover:underline">Recuperar</button>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
          <p className="text-sm text-emerald-400 text-center">
            💡 Cadastre seu usuário e senha para entrar
          </p>
        </div>
      </div>
    );
  }

  // User Dashboard
  return (
    <div className="space-y-6">
      {/* User Header */}
      <Card className="border-neutral-500/30 bg-gradient-to-r from-emerald-600/20 to-emerald-700/20 backdrop-blur-sm border-emerald-500/40">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-emerald-500/20">
                <User className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white"> {userData.name}</h2>
                <p className="text-neutral-300">{userData.email}</p>
                <p className="text-sm text-neutral-400">ID: {userData.accountId}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-neutral-300 mb-1">Saldo Disponível</p>
              <p className="text-4xl font-bold text-emerald-400">
                {userData.currency} {userData.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="mt-3 border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                size="sm"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Send Transfer */}
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-red-500/10">
                <ArrowUpRight className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <CardTitle className="text-white">Fazer Transferência</CardTitle>
                <CardDescription className="text-neutral-300">
                  Envie dinheiro para outra conta
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neutral-200">Destinatário</Label>
              <Input
                placeholder="Nome ou ID da conta"
                value={transferRecipient}
                onChange={(e) => setTransferRecipient(e.target.value)}
                className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-neutral-200">Valor</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-200">Moeda</Label>
                <Select value={transferCurrency} onValueChange={setTransferCurrency}>
                  <SelectTrigger className="bg-neutral-900/50 border-neutral-500/40 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-900 border-neutral-500/40">
                    <SelectItem value="BRL" className="text-white">BRL</SelectItem>
                    <SelectItem value="USD" className="text-white">USD</SelectItem>
                    <SelectItem value="EUR" className="text-white">EUR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-neutral-200">Descrição (Opcional)</Label>
              <Input
                placeholder="Ex: Pagamento de fatura"
                value={transferDescription}
                onChange={(e) => setTransferDescription(e.target.value)}
                className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
              />
            </div>
            <Button
              onClick={handleTransfer}
              disabled={loading}
              className="w-full bg-red-500 hover:bg-red-600 text-white"
            >
              <ArrowUpRight className="w-4 h-4 mr-2" />
              {loading ? "Processando..." : "Enviar Transferência"}
            </Button>
          </CardContent>
        </Card>

        {/* Receivements Chart */}
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <CardTitle className="text-white">Recebimentos por Moeda</CardTitle>
                <CardDescription className="text-neutral-300">
                  Histórico de receitas em USD e EUR
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={receivementsData}>
                <defs>
                  <linearGradient id="colorUSD" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorEUR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                <XAxis dataKey="month" stroke="#a3a3a3" />
                <YAxis stroke="#a3a3a3" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px' }}
                  labelStyle={{ color: '#a3a3a3' }}
                />
                <Area type="monotone" dataKey="USD" stroke="#10b981" fillOpacity={1} fill="url(#colorUSD)" strokeWidth={2} />
                <Area type="monotone" dataKey="EUR" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEUR)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-sm text-neutral-300">USD</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-neutral-300">EUR</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Schedule Payment */}
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-500/10">
                <Calendar className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <CardTitle className="text-white">Agendar Transação</CardTitle>
                <CardDescription className="text-neutral-300">
                  Programe um pagamento ou recebimento futuro
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <Label className="text-neutral-200">Tipo</Label>
                <Select value={scheduleType} onValueChange={(v) => setScheduleType(v as "send" | "receive")}>
                  <SelectTrigger className="bg-neutral-900/50 border-neutral-500/40 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-900 border-neutral-500/40">
                    <SelectItem value="send" className="text-white">Enviar</SelectItem>
                    <SelectItem value="receive" className="text-white">Receber</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-200">{scheduleType === "send" ? "Destinatário" : "Remetente"}</Label>
                <Input
                  placeholder="Nome"
                  value={scheduleRecipient}
                  onChange={(e) => setScheduleRecipient(e.target.value)}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="space-y-2">
                <Label className="text-neutral-200">Valor</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={scheduleAmount}
                  onChange={(e) => setScheduleAmount(e.target.value)}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-200">Moeda</Label>
                <Select value={scheduleCurrency} onValueChange={setScheduleCurrency}>
                  <SelectTrigger className="bg-neutral-900/50 border-neutral-500/40 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-neutral-900 border-neutral-500/40">
                    <SelectItem value="BRL" className="text-white">BRL</SelectItem>
                    <SelectItem value="USD" className="text-white">USD</SelectItem>
                    <SelectItem value="EUR" className="text-white">EUR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-200">Data</Label>
                <Input
                  type="datetime-local"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white"
                />
              </div>
            </div>
            <Button
              onClick={handleSchedule}
              disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              {loading ? "Agendando..." : "Criar Agendamento"}
            </Button>
          </CardContent>
        </Card>

        {/* Withdrawals Chart */}
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-red-500/10">
                <TrendingDown className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <CardTitle className="text-white">Fluxo de Retiradas</CardTitle>
                <CardDescription className="text-neutral-300">
                  Volume mensal de saques em BRL
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={withdrawalsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                <XAxis dataKey="month" stroke="#a3a3a3" />
                <YAxis stroke="#a3a3a3" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px' }}
                  labelStyle={{ color: '#a3a3a3' }}
                />
                <Bar dataKey="valor" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Transactions History */}
      <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Clock className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <CardTitle className="text-white">Extrato Simplificado</CardTitle>
                <CardDescription className="text-neutral-300">
                  Filtre suas transações por período
                </CardDescription>
              </div>
            </div>

            {/* Period Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => setPeriodFilter("all")}
                variant={periodFilter === "all" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "all"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                Tudo
              </Button>
              <Button
                onClick={() => setPeriodFilter("today")}
                variant={periodFilter === "today" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "today"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                Hoje
              </Button>
              <Button
                onClick={() => setPeriodFilter("week")}
                variant={periodFilter === "week" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "week"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                7 dias
              </Button>
              <Button
                onClick={() => setPeriodFilter("month")}
                variant={periodFilter === "month" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "month"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                30 dias
              </Button>
              <Button
                onClick={() => setPeriodFilter("quarter")}
                variant={periodFilter === "quarter" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "quarter"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                3 meses
              </Button>
              <Button
                onClick={() => setPeriodFilter("year")}
                variant={periodFilter === "year" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "year"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                1 ano
              </Button>
              <Button
                onClick={() => setPeriodFilter("custom")}
                variant={periodFilter === "custom" ? "default" : "outline"}
                size="sm"
                className={periodFilter === "custom"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-neutral-500/50 text-neutral-300 hover:bg-neutral-700/50"
                }
              >
                <Calendar className="w-4 h-4 mr-1" />
                Personalizado
              </Button>
            </div>
          </div>

          {/* Custom Date Range Picker */}
          {periodFilter === "custom" && (
            <div className="mt-4 p-4 bg-neutral-900/50 border border-neutral-600/30 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-neutral-200 text-sm">Data Inicial</Label>
                  <Input
                    type="date"
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="bg-neutral-900/50 border-neutral-500/40 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-neutral-200 text-sm">Data Final</Label>
                  <Input
                    type="date"
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="bg-neutral-900/50 border-neutral-500/40 text-white"
                  />
                </div>
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-sm text-blue-400">
              📊 Exibindo <span className="font-bold">{getFilteredTransactions().length}</span> transação(ões)
              {periodFilter === "all" && " (Todas)"}
              {periodFilter === "today" && " (Hoje)"}
              {periodFilter === "week" && " (Últimos 7 dias)"}
              {periodFilter === "month" && " (Últimos 30 dias)"}
              {periodFilter === "quarter" && " (Últimos 3 meses)"}
              {periodFilter === "year" && " (Último ano)"}
              {periodFilter === "custom" && " (Período personalizado)"}
            </p>
          </div>
          <div className="space-y-3">
            {getFilteredTransactions().map((txn) => {
              console.log("TXN RAW:", txn);
              const amount = Number(txn.ledgerAmount ?? 0);
              const { color: typeColor, bg: bgColor, icon, labelPrefix } = getTxnVisuals(txn.transactionType);

              const counterparty = txn.counterparty ?? "—";
              return (
                <div key={txn.id} className="flex items-center justify-between p-3 bg-neutral-900/50 border border-neutral-600/30 rounded-lg hover:bg-neutral-900/70 transition-colors">

                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${bgColor}`}>{icon}</div>
                    <div>
                      <p className="font-medium text-white text-sm">
                        {labelPrefix}: <span className="font-bold">{txn.counterparty ?? "—"}</span>
                      </p>
                      <p className="text-xs text-neutral-400">
                        {txn.createdAt
                          ? new Date(txn.createdAt).toLocaleString("pt-BR", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })
                          : "—"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={`text-base font-bold ${typeColor}`}>
                        {["FX_OUT", "TRANSFER_DEBIT"].includes(txn.transactionType) ? "-" : "+"}
                        {txn.currency} {amount.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1 justify-end">
                        {/*  {txn.status === "completed" && (
                          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 text-xs">
                            Concluído
                          </Badge>
                        )}
                        {txn.status === "pending" && (
                          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/40 text-xs">
                            Pendente
                          </Badge>
                        )}
                        {txn.status === "cancelled" && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/40 text-xs">
                            Cancelado
                          </Badge>
                        )} */}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}