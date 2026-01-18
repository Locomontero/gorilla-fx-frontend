import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Shield, Users, Award, Headphones, Mail, Phone, User, MessageCircle, CheckCircle, Target, Heart } from "lucide-react";

interface SobrePageProps {
  onNavigateToSystem: () => void;
}

export function SobrePage({ onNavigateToSystem }: SobrePageProps) {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5551999020666', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:patrick.monteiro@gorillacode.com.br';
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center">
        <div className="space-y-4">
          <h2 className="text-5xl font-bold text-white leading-tight">
            Nosso <span className="text-emerald-400">Compromisso</span> com Você
          </h2>
          <p className="text-xl text-neutral-300">
            Na GORILLA Cambio FX, sua confiança é nosso maior patrimônio. Trabalhamos com transparência, 
            segurança e excelência para garantir as melhores operações cambiais do mercado.
          </p>
        </div>
      </div>

      {/* Commitment Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-emerald-500/10">
                <Target className="w-6 h-6 text-emerald-500" />
              </div>
              <CardTitle className="text-white">Nossa Missão</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-300 leading-relaxed">
              Democratizar o acesso ao mercado cambial, oferecendo soluções tecnológicas de ponta 
              que combinam agilidade, segurança e as melhores taxas do mercado. Acreditamos que 
              cada cliente merece um serviço excepcional, independente do volume de suas operações.
            </p>
          </CardContent>
        </Card>

        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-emerald-500/10">
                <Heart className="w-6 h-6 text-emerald-500" />
              </div>
              <CardTitle className="text-white">Nossos Valores</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-300 leading-relaxed">
              Transparência absoluta em todas as transações, compromisso com a segurança dos seus 
              recursos e atendimento personalizado. Nossa força está em construir relacionamentos 
              duradouros baseados em confiança, ética e resultados consistentes.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Why Trust Us */}
      <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white text-3xl text-center">Por que Confiar na GORILLA?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-emerald-500/10">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Regulamentação Total</h3>
                <p className="text-neutral-300">
                  Operamos em total conformidade com as regulamentações do Banco Central e órgãos 
                  internacionais, garantindo legalidade e segurança em todas as operações.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-emerald-500/10">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Tecnologia de Ponta</h3>
                <p className="text-neutral-300">
                  Plataforma desenvolvida com os mais altos padrões de segurança, criptografia 
                  avançada e infraestrutura redundante para garantir disponibilidade 24/7.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-emerald-500/10">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Atendimento Humanizado</h3>
                <p className="text-neutral-300">
                  Equipe especializada pronta para atender suas necessidades, com suporte 
                  personalizado e consultoria cambial para otimizar suas operações.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-lg bg-emerald-500/10">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Transparência Total</h3>
                <p className="text-neutral-300">
                  Sem taxas ocultas, sem surpresas. Você sabe exatamente o que está pagando 
                  antes de confirmar qualquer operação. Clareza é nosso compromisso.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Differentials */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm text-center">
          <CardContent className="pt-6 space-y-3">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-emerald-500/10">
                <Shield className="w-8 h-8 text-emerald-500" />
              </div>
            </div>
            <h3 className="font-bold text-white text-lg">Segurança Máxima</h3>
            <p className="text-sm text-neutral-300">
              Criptografia bancária e proteção multicamadas para seus dados e transações
            </p>
          </CardContent>
        </Card>

        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm text-center">
          <CardContent className="pt-6 space-y-3">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-emerald-500/10">
                <Users className="w-8 h-8 text-emerald-500" />
              </div>
            </div>
            <h3 className="font-bold text-white text-lg">Experiência</h3>
            <p className="text-sm text-neutral-300">
              Mais de 10 anos atendendo clientes e empresas de todos os portes
            </p>
          </CardContent>
        </Card>

        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm text-center">
          <CardContent className="pt-6 space-y-3">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-emerald-500/10">
                <Award className="w-8 h-8 text-emerald-500" />
              </div>
            </div>
            <h3 className="font-bold text-white text-lg">Excelência</h3>
            <p className="text-sm text-neutral-300">
              Reconhecidos pela qualidade do serviço e satisfação dos clientes
            </p>
          </CardContent>
        </Card>

        <Card className="border-neutral-500/30 bg-neutral-800/70 backdrop-blur-sm text-center">
          <CardContent className="pt-6 space-y-3">
            <div className="flex justify-center">
              <div className="p-4 rounded-full bg-emerald-500/10">
                <Headphones className="w-8 h-8 text-emerald-500" />
              </div>
            </div>
            <h3 className="font-bold text-white text-lg">Suporte 24/7</h3>
            <p className="text-sm text-neutral-300">
              Atendimento disponível a qualquer hora para resolver suas dúvidas
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Contact Section */}
      <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-900/40 to-neutral-800/70 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white text-3xl text-center">Entre em Contato</CardTitle>
          <CardDescription className="text-neutral-300 text-center text-lg mt-2">
            Nossa equipe está pronta para atender você e esclarecer todas as suas dúvidas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-lg bg-neutral-900/40">
                  <div className="p-3 rounded-lg bg-emerald-500/10">
                    <Phone className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-white mb-1">Telefone / WhatsApp</h4>
                    <p className="text-neutral-300 text-lg">BRAZIL +55 51 99902-0666</p>
                    <Button
                      onClick={handleWhatsApp}
                      className="mt-3 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Abrir WhatsApp
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg bg-neutral-900/40">
                  <div className="p-3 rounded-lg bg-emerald-500/10">
                    <Mail className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-white mb-1">Email</h4>
                    <p className="text-neutral-300 break-all">patrick.monteiro@gorillacode.com.br</p>
                    <Button
                      onClick={handleEmail}
                      variant="outline"
                      className="mt-3 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Enviar Email
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Responsible Engineer */}
            <div className="flex items-center justify-center">
              <Card className="border-neutral-500/30 bg-neutral-900/50 backdrop-blur-sm w-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white">Engenheiro Responsável</CardTitle>
                      <CardDescription className="text-neutral-300">Software Engineer</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                      <p className="text-2xl font-bold text-emerald-400 text-center">
                        Patrick Monteiro
                      </p>
                    </div>
                    
                    <div className="space-y-2 text-sm text-neutral-300">
                      <p className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        Desenvolvimento e Arquitetura
                      </p>
                      <p className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        Segurança da Plataforma
                      </p>
                      <p className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        Suporte Técnico Especializado
                      </p>
                    </div>

                    <div className="pt-4">
                      <p className="text-xs text-neutral-400 text-center italic">
                        "Desenvolvemos esta plataforma com foco em segurança, performance e 
                        experiência do usuário. Estamos sempre disponíveis para garantir o 
                        melhor serviço."
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="border-emerald-500/30 bg-gradient-to-br from-neutral-800/70 to-emerald-900/20 backdrop-blur-sm">
        <CardContent className="py-12">
          <div className="text-center space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Pronto para Começar suas Operações?
            </h3>
            <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
              Junte-se a milhares de clientes satisfeitos que confiam na força e 
              segurança da GORILLA Cambio FX
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={onNavigateToSystem}
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-6 text-lg"
              >
                Acessar Sistema
              </Button>
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                variant="outline"
                className="border-green-500/50 text-green-400 hover:bg-green-500/10 px-12 py-6 text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
