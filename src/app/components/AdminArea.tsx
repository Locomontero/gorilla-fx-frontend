import { useState } from "react";
import { api, authApi } from "../Axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Shield, Lock, Eye, EyeOff, Building2, Search, DollarSign, LogOut, UserCog, Plus, CheckCircle, Users, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { validarCPF, validarCNPJ, validarEmail, formatarCPF, formatarCNPJ, formatarTelefone } from "../utils/validators";
import { countries } from "../utils/countries";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getAccountById } from "../api/admin/accounts";

export function AdminArea() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Admin login states
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  // Admin data (mock)
  const [adminData] = useState({
    name: "Admin Patrick Monteiro",
    email: "patrick.monteiro@gorillacode.com.br",
    role: "Administrador",
    company: "GORILLA Cambio FX"
  });

  // Account creation states
  const [accountType, setAccountType] = useState<"PF" | "PJ">("PF");
  const [fullName, setFullName] = useState("");
  const [document, setDocument] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("BR");
  const [address, setAddress] = useState("");
  const [initialBalance, setInitialBalance] = useState("");

  // Search account states
  const [accountId, setAccountId] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);

  // Payment processing states
  const [paymentAccountId, setPaymentAccountId] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentCurrency, setPaymentCurrency] = useState("BRL");
  const [paymentType, setPaymentType] = useState<"deposit" | "withdrawal">("deposit");

  // Mock data for client metrics chart
  const clientMetricsData = [
    { month: "Jul", ativos: 8245, inativos: 523, pendentes: 1108, novosAcessos: 832 },
    { month: "Ago", ativos: 8678, inativos: 519, pendentes: 1212, novosAcessos: 945 },
    { month: "Set", ativos: 9103, inativos: 521, pendentes: 1415, novosAcessos: 838 },
    { month: "Out", ativos: 9538, inativos: 525, pendentes: 1210, novosAcessos: 952 },
    { month: "Nov", ativos: 9871, inativos: 528, pendentes: 1618, novosAcessos: 948 },
    { month: "Dez", ativos: 10212, inativos: 530, pendentes: 1814, novosAcessos: 1061 },
    { month: "Jan", ativos: 10558, inativos: 532, pendentes: 2022, novosAcessos: 1170 }
  ];

  // Dashboard stats calculations
  const totalClientesAtivos = 10558;
  const totalClientesInativos = 532;
  const totalClientesPendentes = 2022;
  const totalClientesGeral = totalClientesAtivos + totalClientesInativos + totalClientesPendentes; // 13112

  // Financial stats (in billions/millions)
  const saldoContasAtivas = 2.15; // R$ 2.15B
  const saldoContasInativas = 0.185; // R$ 185M
  const saldoContasPendentes = 0.205; // R$ 205M
  const saldoTotalGeral = saldoContasAtivas + saldoContasInativas + saldoContasPendentes; // R$ 2.54B

  const handleAdminLogin = async () => {
    if (!adminUsername.trim() || !adminPassword.trim()) {
      toast.error("Por favor, preencha usuário e senha");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.post("/login", {
        username: adminUsername,
        password: adminPassword,
      });

      const { token, role } = response.data;

      if (role !== "ADMIN") {
        toast.error("Acesso negado: apenas administradores podem entrar aqui");
        setAdminPassword("");
        return;
      }

      localStorage.setItem("token", token);
      setIsLoggedIn(true);
      toast.success(`Bem-vindo, ${adminUsername}!`);
      setAdminPassword("");
    } catch (err: any) {
      toast.error("Usuário ou senha inválidos");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogout = () => {
    setIsLoggedIn(false);
    setAdminUsername("");
    setAdminPassword("");
    toast.success("Logout administrativo realizado");
  };

  const handleCreateAccount = () => {
    // Validations
    if (!fullName.trim()) {
      toast.error("Nome completo é obrigatório");
      return;
    }

    if (accountType === "PF" && !validarCPF(document)) {
      toast.error("CPF inválido");
      return;
    }

    if (accountType === "PJ" && !validarCNPJ(document)) {
      toast.error("CNPJ inválido");
      return;
    }

    if (!validarEmail(email)) {
      toast.error("Email inválido");
      return;
    }

    if (!phone.trim()) {
      toast.error("Telefone é obrigatório");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newAccountId = `ACC-${Date.now().toString().slice(-8)}`;
      toast.success(`Conta ${newAccountId} criada com sucesso!`);

      // Clear form
      setFullName("");
      setDocument("");
      setEmail("");
      setPhone("");
      setAddress("");
      setInitialBalance("");
      setLoading(false);
    }, 1000);
  };

  const handleSearchAccount = async () => {
    if (!accountId.trim()) {
      toast.error("Digite um ID de conta");
      return;
    }

    setLoading(true);
    try {
      const response = await getAccountById(accountId);
      setSearchResult(response.data);
      toast.success("Conta encontrada!");
    } catch (err: any) {
      console.error(err);
      if (err.response?.status === 404) {
        toast.error("Conta não encontrada");
      } else if (err.response?.status === 403) {
        toast.error("Você não tem permissão para acessar essa conta");
      } else {
        toast.error("Erro ao buscar a conta");
      }
      setSearchResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleProcessPayment = () => {
    if (!paymentAccountId.trim() || !paymentAmount) {
      toast.error("Preencha todos os campos");
      return;
    }

    const amount = parseFloat(paymentAmount);
    if (amount <= 0) {
      toast.error("Valor inválido");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      toast.success(
        `${paymentType === "deposit" ? "Depósito" : "Saque"} de ${paymentCurrency} ${amount.toFixed(2)} processado com sucesso!`
      );
      setPaymentAccountId("");
      setPaymentAmount("");
      setLoading(false);
    }, 1000);
  };

  // Admin Login Screen
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto mt-12">
        <Card className="border-amber-500/30 bg-neutral-800/80 backdrop-blur-sm shadow-xl shadow-amber-500/10">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-amber-500/10 border-2 border-amber-500/30">
                <Shield className="w-12 h-12 text-amber-500" />
              </div>
            </div>
            <CardTitle className="text-2xl text-white flex items-center justify-center gap-2">
              <UserCog className="w-6 h-6 text-amber-400" />
              Área Administrativa
            </CardTitle>
            <CardDescription className="text-neutral-300">
              Acesso restrito para administradores do sistema
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-xs text-amber-400 text-center font-medium">
                🔒 ACESSO RESTRITO - Somente pessoal autorizado
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-username" className="text-neutral-200 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                Usuário Administrativo
              </Label>
              <div className="relative">
                <UserCog className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
                <Input
                  id="admin-username"
                  placeholder="admin@gorillacode.com.br"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                  className="pl-10 bg-neutral-900/50 border-amber-500/40 text-white placeholder:text-neutral-400 focus:border-amber-500/60"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password" className="text-neutral-200 flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-400" />
                Senha Administrativa
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
                <Input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                  className="pl-10 pr-10 bg-neutral-900/50 border-amber-500/40 text-white placeholder:text-neutral-400 focus:border-amber-500/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-400/70 hover:text-amber-400"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              onClick={handleAdminLogin}
              disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg shadow-lg shadow-amber-600/20"
            >
              <Shield className="w-5 h-5 mr-2" />
              {loading ? "Autenticando..." : "Acessar Sistema"}
            </Button>

            <div className="text-center pt-4">
              <p className="text-xs text-neutral-400">
                Todas as ações são registradas e monitoradas
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <p className="text-sm text-amber-400 text-center">
            💡 Modo demonstração: Use qualquer credencial administrativa para entrar
          </p>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <Card className="border-amber-500/30 bg-gradient-to-r from-amber-600/20 to-amber-700/20 backdrop-blur-sm border-amber-500/40 shadow-lg shadow-amber-500/10">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-amber-500/20 border-2 border-amber-500/30">
                <Shield className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  {adminData.name}
                  <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/40">
                    {adminData.role}
                  </Badge>
                </h2>
                <p className="text-neutral-300">{adminData.email}</p>
                <p className="text-sm text-neutral-400">{adminData.company}</p>
              </div>
            </div>
            <div className="text-right">
              <Button
                onClick={handleAdminLogout}
                variant="outline"
                className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair do Admin
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Dashboard Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-600/20 to-emerald-700/20 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-300 mb-1">Saldo Contas Ativas</p>
                <p className="text-2xl font-bold text-emerald-400">R$ {saldoContasAtivas.toFixed(2)}B</p>
                <p className="text-xs text-neutral-400 mt-1">{totalClientesAtivos} clientes</p>
              </div>
              <div className="p-3 rounded-full bg-emerald-500/20">
                <DollarSign className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-500/30 bg-gradient-to-br from-red-600/20 to-red-700/20 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-300 mb-1">Saldo Contas Inativas</p>
                <p className="text-2xl font-bold text-red-400">R$ {saldoContasInativas.toFixed(0)}M</p>
                <p className="text-xs text-neutral-400 mt-1">{totalClientesInativos} clientes</p>
              </div>
              <div className="p-3 rounded-full bg-red-500/20">
                <DollarSign className="w-6 h-6 text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-500/30 bg-gradient-to-br from-amber-600/20 to-amber-700/20 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-300 mb-1">Saldo Contas Pendentes</p>
                <p className="text-2xl font-bold text-amber-400">R$ {saldoContasPendentes.toFixed(0)}M</p>
                <p className="text-xs text-neutral-400 mt-1">{totalClientesPendentes} clientes</p>
              </div>
              <div className="p-3 rounded-full bg-amber-500/20">
                <DollarSign className="w-6 h-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/30 bg-gradient-to-br from-purple-600/20 to-purple-700/20 backdrop-blur-sm">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-300 mb-1">Volume Total Geral</p>
                <p className="text-3xl font-bold text-purple-400">R$ {saldoTotalGeral.toFixed(2)}B</p>
                <p className="text-xs text-neutral-400 mt-1">{totalClientesGeral.toLocaleString('pt-BR')} clientes totais</p>
              </div>
              <div className="p-3 rounded-full bg-purple-500/20">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Create Account */}
        <Card className="border-amber-500/20 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-500/10">
                <Plus className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <CardTitle className="text-white">Criar Nova Conta</CardTitle>
                <CardDescription className="text-neutral-300">
                  Cadastre um novo cliente no sistema
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Button
                onClick={() => setAccountType("PF")}
                variant={accountType === "PF" ? "default" : "outline"}
                className={accountType === "PF" ? "flex-1 bg-amber-600 hover:bg-amber-700" : "flex-1 border-neutral-500/50"}
              >
                Pessoa Física
              </Button>
              <Button
                onClick={() => setAccountType("PJ")}
                variant={accountType === "PJ" ? "default" : "outline"}
                className={accountType === "PJ" ? "flex-1 bg-amber-600 hover:bg-amber-700" : "flex-1 border-neutral-500/50"}
              >
                Pessoa Jurídica
              </Button>
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-200">
                {accountType === "PF" ? "Nome Completo" : "Razão Social"}
              </Label>
              <Input
                placeholder={accountType === "PF" ? "João da Silva" : "Empresa LTDA"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-200">
                {accountType === "PF" ? "CPF" : "CNPJ"}
              </Label>
              <Input
                placeholder={accountType === "PF" ? "000.000.000-00" : "00.000.000/0000-00"}
                value={document}
                onChange={(e) => {
                  const formatted = accountType === "PF"
                    ? formatarCPF(e.target.value)
                    : formatarCNPJ(e.target.value);
                  setDocument(formatted);
                }}
                className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-neutral-200">Email</Label>
                <Input
                  type="email"
                  placeholder="email@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-neutral-200">Telefone</Label>
                <Input
                  placeholder="+55 51 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(formatarTelefone(e.target.value))}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-200">País</Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="bg-neutral-900/50 border-neutral-500/40 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-900 border-neutral-500/40 max-h-60">
                  {countries.map((c) => (
                    <SelectItem key={c.code} value={c.code} className="text-white">
                      {c.flag} {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-200">Endereço (Opcional)</Label>
              <Input
                placeholder="Rua, número, cidade"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-neutral-200">Saldo Inicial (Opcional)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={initialBalance}
                onChange={(e) => setInitialBalance(e.target.value)}
                className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
              />
            </div>

            <Button
              onClick={handleCreateAccount}
              disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              {loading ? "Criando..." : "Criar Conta"}
            </Button>
          </CardContent>
        </Card>

        {/* Search Account */}
        <div className="space-y-6">
          <Card className="border-amber-500/20 bg-neutral-800/70 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Search className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Buscar Conta</CardTitle>
                  <CardDescription className="text-neutral-300">
                    Consulte informações de um cliente
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Digite o ID da conta (ex: ACC-12345678)"
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearchAccount()}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
                <Button
                  onClick={handleSearchAccount}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>

              {searchResult && (
                <div className="space-y-3 p-4 bg-neutral-900/50 border border-neutral-600/30 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{searchResult.name}</h3>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40">
                      {searchResult.status}
                    </Badge>
                  </div>
                  <Separator className="bg-neutral-600/30" />
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-neutral-400">ID da Conta</p>
                      <p className="text-white font-medium">{searchResult.id}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400">Tipo</p>
                      <p className="text-white font-medium">{searchResult.type}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400">Documento</p>
                      <p className="text-white font-medium">{searchResult.document}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400">Email</p>
                      <p className="text-white font-medium">{searchResult.email}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400">Telefone</p>
                      <p className="text-white font-medium">{searchResult.phone}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400">Saldo</p>
                      <p className="text-emerald-400 font-bold">BRL {searchResult.balance.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400">Data de Criação</p>
                      <p className="text-white font-medium">{searchResult.createdAt}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Process Payment */}
          <Card className="border-amber-500/20 bg-neutral-800/70 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <DollarSign className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <CardTitle className="text-white">Processar Pagamento</CardTitle>
                  <CardDescription className="text-neutral-300">
                    Execute depósitos ou saques
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button
                  onClick={() => setPaymentType("deposit")}
                  variant={paymentType === "deposit" ? "default" : "outline"}
                  className={paymentType === "deposit" ? "flex-1 bg-emerald-600 hover:bg-emerald-700" : "flex-1 border-neutral-500/50"}
                >
                  Depósito
                </Button>
                <Button
                  onClick={() => setPaymentType("withdrawal")}
                  variant={paymentType === "withdrawal" ? "default" : "outline"}
                  className={paymentType === "withdrawal" ? "flex-1 bg-red-600 hover:bg-red-700" : "flex-1 border-neutral-500/50"}
                >
                  Saque
                </Button>
              </div>

              <div className="space-y-2">
                <Label className="text-neutral-200">ID da Conta</Label>
                <Input
                  placeholder="ACC-12345678"
                  value={paymentAccountId}
                  onChange={(e) => setPaymentAccountId(e.target.value)}
                  className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-neutral-200">Valor</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="bg-neutral-900/50 border-neutral-500/40 text-white placeholder:text-neutral-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-neutral-200">Moeda</Label>
                  <Select value={paymentCurrency} onValueChange={setPaymentCurrency}>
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

              <Button
                onClick={handleProcessPayment}
                disabled={loading}
                className={paymentType === "deposit"
                  ? "w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "w-full bg-red-600 hover:bg-red-700 text-white"
                }
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {loading ? "Processando..." : `Processar ${paymentType === "deposit" ? "Depósito" : "Saque"}`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Client Metrics Chart */}
      <Card className="border-amber-500/20 bg-neutral-800/70 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Users className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <CardTitle className="text-white">Métricas Mensais de Clientes</CardTitle>
              <CardDescription className="text-neutral-300">
                Acompanhe o crescimento e status de clientes por mês
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Summary Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <p className="text-sm text-neutral-300">Ativos</p>
              </div>
              <p className="text-2xl font-bold text-emerald-400">{totalClientesAtivos}</p>
              <p className="text-xs text-neutral-400 mt-1">+46 este mês</p>
            </div>
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <p className="text-sm text-neutral-300">Inativos</p>
              </div>
              <p className="text-2xl font-bold text-red-400">{totalClientesInativos}</p>
              <p className="text-xs text-neutral-400 mt-1">+2 este mês</p>
            </div>
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <p className="text-sm text-neutral-300">Pendentes</p>
              </div>
              <p className="text-2xl font-bold text-amber-400">{totalClientesPendentes}</p>
              <p className="text-xs text-neutral-400 mt-1">+8 este mês</p>
            </div>
            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <p className="text-sm text-neutral-300">Novos Acessos</p>
              </div>
              <p className="text-2xl font-bold text-blue-400">{clientMetricsData[clientMetricsData.length - 1].novosAcessos}</p>
              <p className="text-xs text-neutral-400 mt-1">+9 vs mês anterior</p>
            </div>
          </div>

          {/* Line Chart */}
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={clientMetricsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="month" stroke="#a3a3a3" />
              <YAxis stroke="#a3a3a3" />
              <Tooltip
                contentStyle={{ backgroundColor: '#262626', border: '1px solid #404040', borderRadius: '8px' }}
                labelStyle={{ color: '#a3a3a3' }}
              />
              <Legend
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
              <Line
                type="monotone"
                dataKey="ativos"
                stroke="#10b981"
                strokeWidth={3}
                name="Clientes Ativos"
                dot={{ fill: '#10b981', r: 5 }}
                activeDot={{ r: 7 }}
              />
              <Line
                type="monotone"
                dataKey="inativos"
                stroke="#ef4444"
                strokeWidth={2}
                name="Clientes Inativos"
                dot={{ fill: '#ef4444', r: 4 }}
                strokeDasharray="5 5"
              />
              <Line
                type="monotone"
                dataKey="pendentes"
                stroke="#f59e0b"
                strokeWidth={2}
                name="Clientes Pendentes"
                dot={{ fill: '#f59e0b', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="novosAcessos"
                stroke="#3b82f6"
                strokeWidth={2.5}
                name="Novos Acessos"
                dot={{ fill: '#3b82f6', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>

          {/* Growth Indicator */}
          <div className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-emerald-500" />
                <div>
                  <p className="text-sm text-neutral-300">Crescimento Total</p>
                  <p className="text-lg font-bold text-white">+2.213 clientes nos últimos 7 meses</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/40 px-4 py-2 text-base">
                +147% de crescimento
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}