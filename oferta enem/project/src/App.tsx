import React, { useState, useEffect } from 'react';
import { Check, Star, Shield, CreditCard, Lock, Users, BookOpen, Target, Lightbulb, Award, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');

  // Função para scroll suave até a seção de ofertas
  const scrollToOffers = () => {
    const offersSection = document.getElementById('offers-section');
    if (offersSection) {
      offersSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }
  };

  // Links de checkout
  const checkoutLinks = {
    inicial: 'https://pay.kirvano.com/9d711654-458b-4632-8564-715f2e3a648d',
    premium: 'https://pay.kirvano.com/8404e3e2-5f61-4406-927d-85be545078a5'
  };

  const popupMessages = [
    "João de São Paulo acabou de garantir o acesso vitalício.",
    "Mais de 25 estudantes compraram hoje.",
    "Maria foi aprovada em Direito na UFMG com nosso método!",
    "Carlos de Belo Horizonte garantiu nota 900+ na redação.",
    "Ana acabou de adquirir o Mestre da Escrita."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMessage = popupMessages[Math.floor(Math.random() * popupMessages.length)];
      setPopupMessage(randomMessage);
      setShowPopup(true);
      
      setTimeout(() => {
        setShowPopup(false);
      }, 4000);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      question: "Sou iniciante, consigo usar os modelos?",
      answer: "Sim! Os modelos foram criados justamente para quem nunca escreveu uma redação. São super simples de usar e vêm com explicações detalhadas."
    },
    {
      question: "Como vou receber o material?",
      answer: "Após a compra, você recebe imediatamente no seu email o link para download de todo o material em PDF."
    },
    {
      question: "O material é atualizado?",
      answer: "Sim! Sempre que há mudanças nas regras ou novos temas surgem, você recebe as atualizações gratuitamente."
    },
    {
      question: "Funciona para qualquer concurso?",
      answer: "Sim! Os modelos são universais e funcionam para ENEM, concursos públicos, vestibulares e qualquer prova de redação."
    }
  ];

  return (
    <div className="min-h-screen bg-white relative overflow-x-hidden">
      {/* Pop-up de Prova Social */}
      {showPopup && (
        <div className="fixed bottom-4 left-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-2xl z-50 animate-bounce">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">{popupMessage}</span>
          </div>
        </div>
      )}

      {/* Banner Animado Superior */}
      <div className="bg-yellow-400 text-gray-800 py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <span className="text-sm font-bold mx-8">🔥 +1000 Alunos Aprovados com o Mestre da Escrita!</span>
          <span className="text-sm font-bold mx-8">⏰ Últimos dias com este preço especial!</span>
          <span className="text-sm font-bold mx-8">🎯 Conquiste sua vaga na Federal!</span>
          <span className="text-sm font-bold mx-8">✅ Método comprovado por milhares de estudantes!</span>
          <span className="text-sm font-bold mx-8">🚀 Transforme sua redação em 7 dias!</span>
        </div>
      </div>

      {/* Banner Principal */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <span className="inline-block bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                🔥 MÉTODO APROVADO POR 2.847 ESTUDANTES
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Cansado da <span className="text-red-400">Paralisia</span> na Redação? Torne-se um <span className="text-yellow-400">Mestre da Escrita</span> e Garanta sua <span className="text-yellow-400">Nota 900+</span> no ENEM, <span className="text-orange-400">Mesmo Sem Dom!</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              🧠 O único método que transforma sua insegurança em confiança total na redação
            </p>
            <button 
              onClick={scrollToOffers}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-orange-500/25 animate-pulse"
            >
              🚀 QUERO MINHA APROVAÇÃO AGORA
            </button>
            <p className="text-sm mt-4 text-blue-200">
              ✅ Acesso imediato • ✅ Garantia de 30 dias • 🔒 Pagamento 100% seguro
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Banner Animado Intermediário */}
      <div className="bg-orange-500 text-white py-3 overflow-hidden">
        <div className="animate-marquee-reverse whitespace-nowrap">
          <span className="text-sm font-bold mx-8">💰 Economize R$ 70,00 hoje mesmo!</span>
          <span className="text-sm font-bold mx-8">🎁 Bônus exclusivos por tempo limitado!</span>
          <span className="text-sm font-bold mx-8">📚 +150 modelos nota 900+ inclusos!</span>
          <span className="text-sm font-bold mx-8">🏆 Aprovação garantida ou seu dinheiro de volta!</span>
          <span className="text-sm font-bold mx-8">⚡ Acesso vitalício por apenas R$ 27,00!</span>
        </div>
      </div>

      {/* Seção da Dor */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
              Você já se perguntou: <span className="text-red-600">"Será que sou bom o suficiente?"</span>
            </h2>
            <p className="text-xl text-gray-700 mb-12 leading-relaxed">
              Eu sei exatamente como você se sente... Aquela <strong>paralisia total</strong> quando você vê o tema da redação. A sensação de que <strong>seu texto é sem graça</strong>, de que você <strong>não sabe nem como começar</strong>. O medo de que uma nota baixa destrua seus sonhos de entrar na faculdade que sempre quis.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500">
                <div className="text-4xl mb-4">😰</div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">"Meu texto é sem graça..."</h3>
                <p className="text-gray-600">Aquela sensação de que suas palavras não convencem ninguém, de que você não tem o "dom" para escrever</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">"Não sei como começar"</h3>
                <p className="text-gray-600">Quando você lê o tema e fica paralisado, sem saber qual a primeira palavra escrever</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500">
                <div className="text-4xl mb-4">💔</div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">"Não vou conseguir..."</h3>
                <p className="text-gray-600">O medo de não ser capaz, de ver seus amigos sendo aprovados enquanto você fica para trás</p>
              </div>
            </div>
            
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>O problema não é sua inteligência!</strong> O problema é que você nunca teve acesso ao <span className="text-blue-600 font-bold">método certo</span> e às <span className="text-blue-600 font-bold">ferramentas certas</span>. O <strong>Mestre da Escrita</strong> vai mudar isso para sempre.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solução */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
              🎯 O <span className="text-blue-600">Mestre da Escrita</span>: Sua Ferramenta Definitiva para a Confiança
            </h2>
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-8 rounded-2xl mb-12">
              <div className="text-6xl mb-4">🧠</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Imagine nunca mais sentir aquela paralisia na redação...
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Com o <strong>Mestre da Escrita</strong> e nossos <strong>modelos prontos</strong> + o <strong>Método E.M.A.D.A.</strong>, você vai entrar na prova sabendo exatamente o que escrever, como escrever e quando escrever. <span className="text-blue-600 font-bold">Sua mente vai estar preparada para qualquer tema!</span>
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="flex items-start space-x-3">
                  <Check className="text-green-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700"><strong>Confiança total</strong> na hora da prova</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-green-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700"><strong>Estrutura clara</strong> para qualquer tema</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="text-green-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700"><strong>Método comprovado</strong> por milhares</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner de Preços */}
      <section id="offers-section" className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                💰 Escolha Seu Plano de Aprovação com o Mestre da Escrita
              </h2>
              <p className="text-xl text-blue-100">Invista no seu futuro hoje mesmo</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Plano Inicial */}
              <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Plano Inicial</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-4">R$ 10,00</div>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center space-x-3">
                    <Check className="text-green-500" size={20} />
                    <span>✅ 50 Modelos de Redação</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-green-500" size={20} />
                    <span>✅ Acesso de 1 ano</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-green-500" size={20} />
                    <span>✅ 5 Temas Quentes</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-green-500" size={20} />
                    <span>🎁 <strong>BÔNUS:</strong> Checklist de Revisão</span>
                  </li>
                </ul>
                <button 
                  onClick={() => window.open(checkoutLinks.inicial, '_blank')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  Escolher Inicial
                </button>
              </div>

              {/* Plano Premium - Destaque */}
              <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-2xl p-8 shadow-2xl relative transform scale-105">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-gray-800 px-4 py-2 rounded-full text-sm font-bold">
                    ✨ OFERTA PREMIUM: O MAIS DESEJADO
                  </span>
                </div>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Mestre da Escrita Completo</h3>
                  <div className="mb-2">
                    <span className="text-lg line-through opacity-75">De R$ 97,00</span>
                  </div>
                  <div className="text-5xl font-bold mb-4">R$ 27,00</div>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    72% OFF
                  </span>
                </div>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center space-x-3">
                    <Check className="text-yellow-300" size={20} />
                    <span>✅ <strong>+150 Modelos Coringa Nota 900+</strong></span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-yellow-300" size={20} />
                    <span>✅ <strong>Acesso VITALÍCIO</strong></span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-yellow-300" size={20} />
                    <span>✅ <strong>Guia Completo Método E.M.A.D.A.</strong></span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-yellow-300" size={20} />
                    <span>🎁 <strong>Bônus #1:</strong> Técnicas de Argumentação Irrefutáveis</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-yellow-300" size={20} />
                    <span>🎁 <strong>Bônus #2:</strong> Mapas Mentais para Estruturação</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="text-yellow-300" size={20} />
                    <span>🎁 <strong>Bônus #3:</strong> Checklist de Revisão Completo</span>
                  </li>
                  <li className="flex items-center space-x-3 bg-yellow-400/20 p-2 rounded-lg">
                    <MessageCircle className="text-yellow-300" size={20} />
                    <span>📲 <strong>SUPER BÔNUS:</strong> Suporte Exclusivo com Professora no WhatsApp!</span>
                  </li>
                </ul>
                <div className="bg-green-500 text-center py-2 rounded-lg mb-4">
                  <span className="font-bold">💰 LEVE R$67,00 EM BÔNUS SOMENTE HOJE!</span>
                </div>
                <button 
                  onClick={() => window.open(checkoutLinks.premium, '_blank')}
                  className="w-full bg-yellow-400 hover:bg-yellow-300 text-gray-800 font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 text-lg shadow-2xl hover:shadow-yellow-400/25 animate-pulse"
                >
                  🎯 GARANTIR ACESSO VITALÍCIO + SUPORTE
                </button>
                <p className="text-center text-sm mt-3 opacity-90">
                  ⚡ Acesso imediato após pagamento
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Método E.M.A.D.A. */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                🧠 O Método <span className="text-blue-600">E.M.A.D.A.</span> do Mestre da Escrita
              </h2>
              <p className="text-xl text-gray-600">O passo a passo científico para redações nota 900+</p>
              <p className="text-lg text-gray-700 mt-4">
                <strong>Nunca mais você ficará perdido(a)!</strong> Este método organiza suas ideias de forma automática.
              </p>
            </div>
            
            <div className="grid md:grid-cols-5 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  E
                </div>
                <h3 className="font-bold text-lg mb-2 text-blue-600">Estratégia</h3>
                <p className="text-gray-600 text-sm">Planeje sua redação antes de começar - nunca mais "branco"!</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  M
                </div>
                <h3 className="font-bold text-lg mb-2 text-green-600">Menção à Tese</h3>
                <p className="text-gray-600 text-sm">Apresente sua tese de forma clara e impactante</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  A
                </div>
                <h3 className="font-bold text-lg mb-2 text-purple-600">Argumento</h3>
                <p className="text-gray-600 text-sm">Desenvolva argumentos sólidos que convencem qualquer corretor</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  D
                </div>
                <h3 className="font-bold text-lg mb-2 text-orange-600">Desenvolvimento</h3>
                <p className="text-gray-600 text-sm">Expanda suas ideias com exemplos que impressionam</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  A
                </div>
                <h3 className="font-bold text-lg mb-2 text-red-600">Alternativa</h3>
                <p className="text-gray-600 text-sm">Proponha soluções que mostram sua maturidade</p>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg mb-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>🎯 Com o E.M.A.D.A., você nunca mais vai "travar"!</strong> Cada letra te guia para o próximo passo, transformando qualquer tema em uma redação nota 900+.
                </p>
              </div>
              <button 
                onClick={scrollToOffers}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-blue-600/25"
              >
                🧠 Quero Dominar o Método E.M.A.D.A.
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Animado Intermediário 2 */}
      <div className="bg-yellow-400 text-gray-800 py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          <span className="text-sm font-bold mx-8">🏆 Transforme sua redação em apenas 7 dias!</span>
          <span className="text-sm font-bold mx-8">📈 De nota baixa para nota 900+ comprovado!</span>
          <span className="text-sm font-bold mx-8">🎯 Método usado por +2.847 aprovados!</span>
          <span className="text-sm font-bold mx-8">💡 Nunca mais tenha "branco" na redação!</span>
          <span className="text-sm font-bold mx-8">🚀 Sua aprovação está garantida!</span>
        </div>
      </div>

      {/* Prova Social */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                💬 Veja Como o Mestre da Escrita Transformou Suas Vidas
              </h2>
              <p className="text-xl text-gray-600">Histórias reais de quem venceu a insegurança e conquistou a aprovação</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Depoimento 1 */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src="https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop" 
                    alt="Maria Silva"
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">Maria Silva</h4>
                    <p className="text-gray-600 text-sm">Aprovada em Medicina - USP</p>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "Eu chorava toda vez que via uma redação... Com o Mestre da Escrita, saí de 560 para <strong className="text-green-600">940 pontos</strong>! Hoje estou realizando meu sonho na USP. Este método salvou minha vida acadêmica!"
                </p>
              </div>

              {/* Depoimento 2 */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src="https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop" 
                    alt="João Pedro"
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">João Pedro</h4>
                    <p className="text-gray-600 text-sm">Aprovado em Engenharia - UFMG</p>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "Acabou minha paralisia! Antes eu tinha ataques de pânico só de pensar na redação. Com o Mestre da Escrita, <strong className="text-blue-600">agora durmo tranquilo</strong> sabendo que tenho a fórmula na minha mente."
                </p>
              </div>

              {/* Depoimento 3 */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src="https://images.pexels.com/photos/3981337/pexels-photo-3981337.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop" 
                    alt="Ana Carolina"
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-800">Ana Carolina</h4>
                    <p className="text-gray-600 text-sm">Aprovada em Direito - PUC</p>
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "Finalmente me senti <strong className="text-purple-600">inteligente e capaz</strong>! O Mestre da Escrita é tão claro que até minha mãe entendeu. Em 2 semanas já estava escrevendo como uma profissional!"
                </p>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <div className="inline-flex items-center space-x-2 bg-green-100 px-6 py-3 rounded-full">
                <Users className="text-green-600" size={24} />
                <span className="text-green-800 font-bold text-lg">+2.847 estudantes transformaram suas vidas com o Mestre da Escrita</span>
              </div>
              <p className="text-gray-600 mt-4 text-lg">
                <strong>Você será o próximo?</strong> Sua história de sucesso pode estar aqui em breve! 🚀
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12">
              <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={48} className="text-gray-800" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🔒 <span className="text-yellow-400">RISCO ZERO</span> - Garantia Incondicional
              </h2>
              <div className="bg-white text-gray-800 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-4">30 Dias de Garantia Total</h3>
                <p className="text-lg mb-4">
                  Eu tenho <strong>tanta certeza</strong> de que você vai amar o Mestre da Escrita que ofereço uma garantia ousada: Se você não ficar <strong>100% satisfeito</strong>, devolvemos <strong>todo seu dinheiro</strong> sem perguntas.
                </p>
                <div className="flex items-center justify-center space-x-4 text-green-600">
                  <Check size={24} />
                  <span className="font-bold">Sem burocracia</span>
                  <Check size={24} />
                  <span className="font-bold">Sem perguntas</span>
                  <Check size={24} />
                  <span className="font-bold">100% do dinheiro de volta</span>
                </div>
              </div>
              <p className="text-xl mb-8">
                <strong>Você tem ZERO RISCO!</strong> Teste por 30 dias completos e comprove que sua vida acadêmica nunca mais será a mesma.
              </p>
              <button 
                onClick={scrollToOffers}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-orange-500/25"
              >
                🛡️ COMEÇAR SEM RISCO AGORA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                ❓ Perguntas Frequentes
              </h2>
              <p className="text-xl text-gray-600">Tire suas últimas dúvidas antes de garantir sua aprovação com o Mestre da Escrita</p>
            </div>
            
            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <button
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="font-semibold text-gray-800">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="text-blue-600" size={24} />
                    ) : (
                      <ChevronDown className="text-blue-600" size={24} />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Sua Aprovação com o <span className="text-orange-400">Mestre da Escrita</span> Está a Um Clique de Distância
            </h2>
            <p className="text-xl mb-8 text-gray-300">
              🎯 Não deixe seu sonho para depois. Milhares já garantiram sua vaga na universidade com o Mestre da Escrita.
            </p>
            
            <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 mb-8">
              <div className="text-center">
                <p className="text-2xl font-bold mb-2">🔥 OFERTA ESPECIAL - ÚLTIMAS VAGAS</p>
                <div className="text-6xl font-bold mb-4">R$ 27,00</div>
                <p className="text-lg mb-4">
                  <strong>Mestre da Escrita Completo + Acesso Vitalício + Todos os Bônus + Suporte Exclusivo no WhatsApp</strong>
                </p>
                <div className="bg-green-500 text-center py-2 rounded-lg mb-6">
                  <span className="font-bold">💰 VOCÊ ECONOMIZA R$ 67,00 EM BÔNUS!</span>
                </div>
                <button 
                  onClick={() => window.open(checkoutLinks.premium, '_blank')}
                  className="bg-yellow-400 hover:bg-yellow-300 text-gray-800 font-bold py-4 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-400/25 animate-pulse"
                >
                  🎯 SIM, QUERO GARANTIR MINHA APROVAÇÃO
                </button>
                <p className="text-sm mt-4 opacity-90">
                  ✅ Pagamento 100% seguro • ✅ Acesso imediato • 🔒 Garantia de 30 dias
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6 text-sm">
              <div className="flex items-center justify-center space-x-2">
                <Lock size={16} />
                <span>Pagamento Seguro</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Shield size={16} />
                <span>Dados Protegidos</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Award size={16} />
                <span>Qualidade Garantida</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Target size={16} />
                <span>Resultado Comprovado</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4 text-orange-400">🔒 Pagamento 100% Seguro</h3>
              <div className="flex justify-center items-center space-x-6 mb-6">
                <div className="flex items-center space-x-2 bg-gray-700 px-4 py-2 rounded-lg">
                  <CreditCard size={24} className="text-blue-400" />
                  <span>Cartão de Crédito</span>
                </div>
                <div className="flex items-center space-x-2 bg-gray-700 px-4 py-2 rounded-lg">
                  <CreditCard size={24} className="text-green-400" />
                  <span>PIX</span>
                </div>
              </div>
              
              <div className="flex justify-center items-center space-x-6 mb-8">
                <div className="bg-green-600 px-3 py-1 rounded text-sm font-bold">
                  🔒 SSL SEGURO
                </div>
                <div className="bg-blue-600 px-3 py-1 rounded text-sm font-bold">
                  ✅ SITE VERIFICADO
                </div>
                <div className="bg-purple-600 px-3 py-1 rounded text-sm font-bold">
                  🛡️ DADOS PROTEGIDOS
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-700 pt-8">
              <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                  <h4 className="font-bold text-lg mb-4 text-orange-400">Contato</h4>
                  <p className="text-gray-300 mb-2">📧 suporte@mestredaescrita.com</p>
                  <p className="text-gray-300">📱 (34) 984146945</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-4 text-orange-400">Garantias</h4>
                  <p className="text-gray-300 mb-2">✅ 30 dias de garantia</p>
                  <p className="text-gray-300">✅ Suporte especializado</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-4 text-orange-400">Segurança</h4>
                  <p className="text-gray-300 mb-2">🔒 Pagamento criptografado</p>
                  <p className="text-gray-300">🛡️ Privacidade garantida</p>
                </div>
              </div>
              
              <div className="text-center mt-8 pt-8 border-t border-gray-700">
                <p className="text-gray-400">
                  © 2024 Mestre da Escrita. Todos os direitos reservados. | 
                  <span className="text-orange-400"> Termos de Uso</span> | 
                  <span className="text-orange-400"> Política de Privacidade</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;