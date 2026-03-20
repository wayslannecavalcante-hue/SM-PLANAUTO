import React, { useState } from 'react';
import { Calendar, Image as ImageIcon, Type, CheckCircle, Clock, LayoutTemplate, Star, ExternalLink, Smartphone, Upload } from 'lucide-react';

const planData = [
  {
    week: 1,
    title: "Semana 1",
    posts: [
      {
        id: 1,
        headline: "Proteção contra Fenômenos Naturais ⛈️🚗",
        art: "Imagem de um carro passando por uma rua com chuva forte, mas com um \"escudo\" protetor sutil ao redor dele. Cores da marca transmitindo segurança.",
        caption: "Chuva forte ou alagamento? Seu patrimônio está seguro! O clima pode ser imprevisível, mas a sua segurança não precisa ser. Com a Planauto Brasil, seu veículo conta com proteção contra danos causados por enchentes, queda de árvores e chuva de granizo. Não deixe seu bem à mercê do tempo! 🌧️🛡️ Fale com nossos consultores e garanta sua tranquilidade em qualquer estação do ano.\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 2,
        headline: "Sexta-feira Santa: Tempo de reflexão, sacrifício e amor. 🙏✨",
        art: "Imagem serena, minimalista e respeitosa. Pode conter uma cruz sutil ao fundo contra um céu de fim de tarde ou elementos que remetam à paz. Cores sóbrias e elegantes.",
        caption: "A Sexta-feira Santa nos convida a pausar, silenciar e refletir sobre o maior ato de amor e sacrifício já feito pela humanidade. Que este dia seja de paz, respeito e renovação da fé em nossos corações e em nossos lares. Uma mensagem de reflexão da família Planauto Brasil para a sua. 🕊️\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 3,
        headline: "Feliz Páscoa! Que a esperança renasça em seu coração. ✝️🤍",
        art: "Arte iluminada, com foco na ressurreição (uma cruz iluminada pelo sol do amanhecer ou luz radiante).",
        caption: "Ele vive! A Páscoa é a celebração da vida, da ressurreição e da verdadeira esperança. Que o sacrifício e a vitória de Cristo inspirem você e sua família a viverem dias de paz, perdão, união e recomeços. A Planauto Brasil deseja a todos os nossos associados um domingo de Páscoa repleto de bênçãos e luz! 🙌✨\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      }
    ]
  },
  {
    week: 2,
    title: "Semana 2",
    posts: [
      {
        id: 4,
        headline: "Assistência 24h em todo o Brasil ⏰🤝",
        art: "Foto noturna de um motorista tranquilo ao lado do carro, falando ao celular. Ícone de guincho 24h em destaque.",
        caption: "Imprevistos não têm hora marcada. Nós temos! O pneu furou no meio da noite? A bateria arriou? Não importa a hora ou o lugar, a Planauto Brasil está sempre pronta para te socorrer. Nossa Assistência 24h cobre todo o território nacional com guincho, socorro mecânico e muito mais. Viaje com a certeza de que nunca estará sozinho. 🛣️\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 5,
        headline: "Garantia de até 100% da Tabela FIPE 🚗🛡️",
        art: "Imagem de uma chave de carro na mão de um cliente feliz ou um carro seguro na garagem.",
        caption: "O seu esforço merece ser protegido por inteiro! Sabemos o quanto você trabalhou para conquistar o seu veículo. Por isso, em caso de roubo ou furto, a Planauto garante o ressarcimento de até 100% do valor da Tabela FIPE. É a segurança financeira que você e sua família precisam para viver sem medo da criminalidade. 🔒 Não deixe seu patrimônio desprotegido. Faça sua cotação agora mesmo no link da bio!\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 6,
        headline: "Proteção para Terceiros: Evite prejuízos e dores de cabeça 💥🚙",
        art: "Foto de dois carros em uma colisão leve no trânsito urbano.",
        caption: "Bateu no carro da frente? A Planauto resolve para você. Um segundo de distração no trânsito pode gerar um grande prejuízo, principalmente se envolver o veículo de outra pessoa. Com a nossa cobertura para terceiros, você fica blindado contra despesas inesperadas e resolve tudo com agilidade e sem burocracia. Dirija com a mente tranquila! 💙 Solicite seu orçamento sem compromisso.\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      }
    ]
  },
  {
    week: 3,
    title: "Semana 3",
    posts: [
      {
        id: 7,
        headline: "A proteção do seu carro a um toque de distância 📱👆",
        art: "Mockup de um smartphone exibindo a interface do aplicativo da Planauto. Destaque visual para os botões de \"Assistência 24h\" e \"Boleto Digital\". Fundo moderno com tons de azul.",
        caption: "A tecnologia existe para facilitar a sua vida, e na Planauto não é diferente. Com o nosso aplicativo exclusivo, você tem acesso rápido à assistência 24h, 2ª via de boletos, rastreamento e todos os detalhes do seu plano, direto na palma da mão. Praticidade e segurança caminhando juntas! 🚀 Já é associado? Baixe o app e aproveite.\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 8,
        headline: "Benefício Carro Reserva: Sua rotina não pode parar 🔑🚘",
        art: "Foto de uma pessoa recebendo as chaves de um carro com um sorriso no rosto.",
        caption: "Seu carro foi para a oficina? Você não fica a pé! A gente sabe que ficar sem carro bagunça toda a rotina: trabalho, filhos, compromissos. É por isso que a Planauto oferece o benefício do Carro Reserva em caso de sinistro. Enquanto cuidamos do seu veículo, você continua se movimentando sem estresse. 💼 Garanta essa comodidade no seu plano. Fale com nossos consultores!\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 9,
        headline: "Cobertura de Vidros, Faróis e Retrovisores 💎🔍",
        art: "Close-up em um farol de LED moderno ou um para-brisa intacto refletindo a luz. Ícones minimalistas de vidro, farol e retrovisor.",
        caption: "Proteção nos mínimos detalhes! Uma pedrinha na estrada é o suficiente para trincar o para-brisa e gerar um gasto não planejado. Mas quem é associado Planauto não esquenta a cabeça com isso. Nossa cobertura inclui reparo ou substituição de vidros, faróis, lanternas e retrovisores. Seu carro sempre novo e seguro. ✨\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      }
    ]
  },
  {
    week: 4,
    title: "Semana 4",
    posts: [
      {
        id: 10,
        headline: "21 de Abril - Dia de Tiradentes: Liberdade para ir e vir com segurança 🇧🇷🛣️",
        art: "Arte comemorativa com elementos que remetam a uma estrada livre e à bandeira do Brasil ou de Minas Gerais de forma sutil ao fundo.",
        caption: "Hoje celebramos a coragem daqueles que lutaram pela nossa liberdade. E para nós, da Planauto Brasil, liberdade de verdade é você poder pegar a estrada, viajar com a família e viver o seu dia a dia com a tranquilidade de quem sabe que está protegido. Viva o Dia de Tiradentes! 🚗💨\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      },
      {
        id: 11,
        headline: "Quem conhece, confia. Veja o que dizem nossos associados! ⭐⭐⭐⭐⭐",
        art: "Mockup de uma avaliação 5 estrelas do Google Meu Negócio. No centro, um balão de fala com um depoimento real de um cliente elogiando a rapidez do guincho ou o atendimento humanizado.",
        caption: "A nossa maior propaganda é a satisfação de quem confia na gente. Trabalhamos todos os dias para entregar um serviço de excelência, com suporte humanizado e ágil nos momentos em que você mais precisa. Faça parte da associação de benefícios que mais cresce no Nordeste! 💙 Clique no link da bio e junte-se a nós.\n\n*(Consulte o regulamento da associação para saber das regras e condições).*",
        feedbackLink: "https://www.google.com/maps/place/Planauto+Brasil/@-7.5632684,-35.0093605,17z/data=!4m8!3m7!1s0x935ef1c0a012271f:0x6f5d8840119b570c!8m2!3d-7.5632684!4d-35.0067856!9m1!1b1!16s%2Fg%2F11bv2ltff2?entry=ttu&g_ep=EgoyMDI2MDMxOC4wIKXMDSoASAFQAw%3D%3D",
        feedbacks: [
          { name: "Marcondes Empilhadeira", text: "Uma ótimo lugar para negociar a segurança do seu carro" },
          { name: "Dora Oliveira", text: "Empresa organizada, com responsabilidade com os seus clientes e realmente cumpre o que estar em contrato." },
          { name: "Ana Maria Andrade", text: "Sou cliente há mais de 5 anos... Sempre que precisei, me atenderam rápido, prestaram um serviço de qualidade e foram atenciosos." },
          { name: "Jaime Alb", text: "Serviço excelente, além de que é o melhor custo benefício da cidade." }
        ]
      },
      {
        id: 12,
        headline: "Tudo o que seu carro precisa em um só lugar: Até 100% FIPE, Assistência 24h e Rastreio 🚀",
        art: "Imagem de impacto de um carro bem cuidado em uma rodovia. Botão visual de \"Cote Agora\".",
        caption: "Não deixe a sorte decidir o futuro do seu veículo! O mês está acabando, mas ainda dá tempo de tomar a melhor decisão para o seu bolso e para a sua paz de espírito. Por que arriscar rodar desprotegido se você pode ter a cobertura mais completa do mercado por um preço justo? Licenciamento SUSEP, assistência nacional e atendimento de primeira. 🚀 O momento de proteger seu carro é AGORA. Mande um direct ou clique no link da bio para garantir sua cotação gratuita!\n\n*(Consulte o regulamento da associação para saber das regras e condições).*"
      }
    ]
  },
  {
    week: 5,
    title: "Stories (Comunicados)",
    isStories: true,
    posts: [
      {
        id: "comunicado-1",
        title: "Feriado Sexta-feira Santa",
        date: "03 de Abril",
        returnDate: "06 de Abril",
        type: "Feriado"
      },
      {
        id: "comunicado-2",
        title: "Feriado de Tiradentes",
        date: "21 de Abril",
        returnDate: "22 de Abril",
        type: "Feriado"
      }
    ]
  }
];

export default function App() {
  const [activeWeek, setActiveWeek] = useState(1);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  const currentWeekData = planData.find(w => w.week === activeWeek);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          {/* Planauto Logo Placeholder / Upload */}
          <div className="flex flex-col relative group cursor-pointer">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleLogoUpload} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              title="Fazer upload da logomarca"
            />
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className="h-10 object-contain" />
            ) : (
              <>
                <div className="flex items-center gap-1">
                  <span className="text-[#0B2B5E] font-bold text-2xl tracking-tight">PLANAUTO</span>
                  <span className="text-[#C8102E] font-bold text-2xl tracking-tight">BRASIL</span>
                </div>
                <span className="text-[10px] tracking-widest text-slate-500 uppercase font-medium mt-0.5">Associação de Benefícios</span>
              </>
            )}
            <div className="absolute -bottom-8 left-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
              <span className="bg-slate-800 text-white text-[10px] px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap shadow-lg">
                <Upload className="w-3 h-3" /> Alterar Logo
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <h1 className="text-lg font-bold text-slate-800">Planejamento de Social Media</h1>
          <p className="text-sm text-slate-500 font-medium tracking-wide uppercase">Abril 2026</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 mt-8">
        {/* Strategy Card */}
        <div className="bg-[#0B2B5E] rounded-2xl p-8 text-white shadow-lg mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-3">Estratégia do Mês</h2>
            <p className="text-blue-100 text-lg max-w-4xl leading-relaxed mb-6">
              Posicionamento focado em <strong className="text-white">Segurança, Valor e Transparência</strong>. Intercalando diferenciais da associação, provas sociais e datas comemorativas com um tom seguro, acolhedor e profissional.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-white/10">
                <LayoutTemplate className="w-4 h-4 text-blue-300" />
                12 Posts no Feed
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-white/10">
                <Clock className="w-4 h-4 text-blue-300" />
                3 Posts por Semana
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-white/10">
                <Smartphone className="w-4 h-4 text-blue-300" />
                2 Comunicados (Stories)
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white p-1.5 rounded-xl shadow-sm border border-slate-200 inline-flex overflow-x-auto max-w-full">
          {planData.map((week) => (
            <button
              key={week.week}
              onClick={() => setActiveWeek(week.week)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 whitespace-nowrap ${
                activeWeek === week.week
                  ? 'bg-[#0B2B5E] text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {week.isStories ? <Smartphone className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
              {week.title}
            </button>
          ))}
        </div>

        {/* Posts/Stories Grid */}
        {currentWeekData?.isStories ? (
          <div className="flex flex-wrap justify-center gap-8">
            {currentWeekData.posts.map((story) => (
              <div key={story.id} className="w-[320px] h-[568px] bg-[#0B2B5E] rounded-[2rem] shadow-xl overflow-hidden relative border-[8px] border-slate-800 flex flex-col items-center text-center px-6 py-8">
                {/* Background Pattern (Subtle Hexagon/Diamond) */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '40px 40px', backgroundPosition: '0 0, 20px 20px' }}></div>
                
                <div className="relative z-10 flex flex-col items-center w-full h-full">
                  {/* Header */}
                  <div className="bg-[#C8102E] text-white font-black text-2xl tracking-widest px-6 py-2 w-[120%] -mx-10 shadow-md transform -skew-x-6 mb-6 mt-2">
                    <div className="transform skew-x-6">COMUNICADO</div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col items-center justify-center w-full">
                    <div className="bg-white text-[#C8102E] font-black text-xl tracking-widest uppercase px-4 py-1 rounded mb-4 shadow-sm">
                      {story.type}
                    </div>

                    <div className="text-white text-sm leading-relaxed font-medium mb-2">
                      Informamos que no dia
                    </div>

                    <div className="bg-[#C8102E] text-white font-black text-3xl px-4 py-2 rounded-lg shadow-md mb-4 w-full border-2 border-white/20">
                      {story.date}
                    </div>

                    <div className="text-white text-sm leading-relaxed font-medium mb-4 px-2">
                      não haverá atendimento administrativo em razão do feriado de <br/>
                      <span className="font-bold text-lg text-amber-300">{story.title.replace('Feriado ', '').replace('Feriado de ', '')}</span>.
                    </div>

                    <div className="text-white/90 text-xs leading-relaxed font-medium bg-white/10 px-4 py-2 rounded-lg border border-white/10">
                      Retornaremos no dia <br/>
                      <span className="font-bold text-white text-sm">{story.returnDate}</span>
                    </div>
                  </div>

                  {/* Footer / Phone */}
                  <div className="w-full mt-6">
                    <div className="bg-[#C8102E] text-white text-[10px] font-bold tracking-widest py-1.5 w-full mb-2 rounded shadow-sm">
                      ASSISTÊNCIA 24H NORMAL
                    </div>
                    <div className="text-white font-black text-2xl tracking-wider mb-6 drop-shadow-md">
                      0800 006 9127
                    </div>
                    
                    {/* Logo Placeholder */}
                    <div className="flex flex-col items-center border-t border-white/20 pt-4 w-full mx-auto">
                      {logoUrl ? (
                        <img src={logoUrl} alt="Logo" className="h-8 object-contain brightness-0 invert" />
                      ) : (
                        <>
                          <div className="flex items-center gap-1">
                            <span className="text-white font-bold text-lg tracking-tight">PLANAUTO</span>
                            <span className="text-white font-light text-lg tracking-tight">BRASIL</span>
                          </div>
                          <span className="text-[6px] tracking-widest text-white/70 uppercase font-medium mt-0.5">Associação de Benefícios</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentWeekData?.posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                {/* Card Header */}
              <div className="bg-[#0B2B5E] px-5 py-3 flex justify-between items-center">
                <span className="text-white font-bold text-sm tracking-wide">POST {post.id.toString().padStart(2, '0')}</span>
                <span className="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded tracking-wider">FEED</span>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                {/* Headline */}
                <h3 className="text-xl font-bold text-slate-800 mb-6 leading-tight">
                  {post.headline}
                </h3>

                {/* Feedbacks (Conditional) */}
                {post.feedbacks && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-amber-700">
                        <Star className="w-4 h-4" />
                        <span className="font-bold text-sm uppercase tracking-wide">Feedbacks para usar</span>
                      </div>
                      <a href={post.feedbackLink} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" /> Alta Qualidade
                      </a>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {post.feedbacks.map((fb, idx) => (
                        <div key={idx} className="bg-white p-2.5 rounded border border-amber-100 shadow-sm">
                          <div className="flex items-center gap-1 mb-1">
                            <div className="font-bold text-slate-700 text-xs">{fb.name}</div>
                            <div className="flex text-amber-400">
                              <Star className="w-3 h-3 fill-current" />
                              <Star className="w-3 h-3 fill-current" />
                              <Star className="w-3 h-3 fill-current" />
                              <Star className="w-3 h-3 fill-current" />
                              <Star className="w-3 h-3 fill-current" />
                            </div>
                          </div>
                          <div className="text-slate-600 text-xs italic">"{fb.text}"</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direcionamento de Arte */}
                <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-5">
                  <div className="flex items-center gap-2 mb-2 text-[#C8102E]">
                    <ImageIcon className="w-4 h-4" />
                    <span className="font-bold text-sm uppercase tracking-wide">Direcionamento de Arte</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {post.art}
                  </p>
                </div>

                {/* Legenda */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 text-[#0B2B5E]">
                    <Type className="w-4 h-4" />
                    <span className="font-bold text-sm uppercase tracking-wide">Legenda</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {post.caption}
                  </p>
                </div>
              </div>
            </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
