import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Phone, Instagram, Facebook, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import logoImg from "@assets/Screenshot_20260526-223120_1779849111724.jpg";

const products = [
  { name: "Pão Caseiro", price: "R$ 0,75 cada", desc: "Pão macio e artesanal", img: "/images/pao-frances.png", available: true },
  { name: "Pão de Queijo", price: "R$ 3,50 cada", desc: "Quentinho e recheado", img: "/images/pao-de-queijo.png", available: true },
  { name: "Café", price: "R$ 4,00 cada", desc: "Fresquinho e aromático", img: "/images/cafe.png", available: true },
  { name: "Croissant de Manteiga", price: "R$ 8,90 cada", desc: "Folhado e amanteigado", img: "/images/croissant.png", available: false },
  { name: "Baguete Artesanal", price: "R$ 12,00 cada", desc: "Crosta dourada", img: "/images/baguete.png", available: false },
  { name: "Pão Integral", price: "R$ 9,50 cada", desc: "Grãos e sementes", img: "/images/pao-integral.png", available: false },
  { name: "Pão de Mel", price: "R$ 4,50 cada", desc: "Mel e especiarias", img: "/images/pao-de-mel.png", available: false },
  { name: "Broa de Milho", price: "R$ 7,00 cada", desc: "Rústica e fofinha", img: "/images/broa-de-milho.png", available: false },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground w-full overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Forno Dourado Padaria" className="h-14 w-14 object-contain rounded-full" />
            <span className="font-serif text-xl font-bold text-primary hidden sm:block">Forno Dourado</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-muted-foreground">
            <a href="#sobre" className="hover:text-primary transition-colors">História</a>
            <a href="#produtos" className="hover:text-primary transition-colors">Produtos</a>
            <a href="#diferencial" className="hover:text-primary transition-colors">Qualidade</a>
            <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
          </div>
          <Button variant="default" className="font-semibold px-6 rounded-full hidden md:inline-flex">
            Fazer Encomenda
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Interior da padaria" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 drop-shadow-lg"
          >
            Sinta o cheiro do lar
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-light mb-10 drop-shadow-md text-gray-100 max-w-2xl mx-auto"
          >
            Tradição, afeto e pão quente saindo do forno desde 1985. A sua padaria de bairro favorita.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button size="lg" className="text-lg px-8 h-14 rounded-full shadow-xl">
              Conheça nossos pães
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="sobre" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-4 block">Quem Somos</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Feito à mão com amor desde 1985</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background rounded-2xl p-8 shadow-sm border border-border/40"
            >
              <div className="text-primary mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016 2.993 2.993 0 002.25-1.016 3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72l1.189-1.19A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72M6.75 18h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .414.336.75.75.75z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Nossa Empresa</h3>
              <p className="text-muted-foreground leading-relaxed">
                A <strong className="text-foreground">Forno Dourado</strong> é uma padaria criada com o objetivo de oferecer produtos frescos, saborosos e acessíveis para o dia a dia. Entre nossos produtos estão pães, salgados, cafés e combos rápidos para quem precisa de praticidade.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-background rounded-2xl p-8 shadow-sm border border-border/40"
            >
              <div className="text-primary mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Nosso Público</h3>
              <p className="text-muted-foreground leading-relaxed">
                Atendemos <strong className="text-foreground">estudantes, trabalhadores, famílias e moradores da comunidade</strong>. Nossa proposta é oferecer qualidade, bom atendimento e preços acessíveis, criando um ambiente acolhedor onde todos possam fazer refeições rápidas ou simplesmente tomar um café com conforto.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-background rounded-2xl p-8 shadow-sm border border-border/40"
            >
              <div className="text-primary mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Impacto Social</h3>
              <p className="text-muted-foreground leading-relaxed">
                Além do aspecto comercial, buscamos <strong className="text-foreground">reduzir o desperdício de alimentos</strong>, destinando produtos excedentes para doações e incentivando ações solidárias. Nossa padaria não tem apenas um objetivo financeiro — tem também um compromisso social com a comunidade.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="produtos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Nossos Pães e Doces</h2>
            <p className="text-muted-foreground text-lg">Saindo do forno a toda hora</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className={`overflow-hidden border-none shadow-md transition-shadow duration-300 h-full flex flex-col group bg-card ${product.available ? "hover:shadow-xl" : "opacity-70"}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      className={`w-full h-full object-cover transition-transform duration-700 ${product.available ? "group-hover:scale-105" : "grayscale"}`}
                    />
                    {!product.available && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-black/80 text-white text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-widest">
                          Indisponível
                        </span>
                      </div>
                    )}
                    {product.available && (
                      <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                        Disponível
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-bold mb-2">{product.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{product.desc}</p>
                    </div>
                    {product.available ? (
                      <p className="text-primary font-bold text-lg">{product.price}</p>
                    ) : (
                      <p className="text-muted-foreground text-sm italic">Indisponível no momento</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="diferencial" className="py-24 px-6 bg-secondary/50 border-y border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Por que a Padaria do Bairro?</h2>
              <ul className="space-y-6">
                {[
                  { title: "Qualidade Artesanal", desc: "Fermentação natural e longa, resultando em mais sabor e leveza." },
                  { title: "Ingredientes Frescos", desc: "Selecionamos criteriosamente tudo que entra na nossa cozinha." },
                  { title: "Tradição de Família", desc: "Receitas guardadas a sete chaves, preparadas com carinho diário." },
                  { title: "Entrega Diária", desc: "Pães quentinhos chegando na sua casa todas as manhãs." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1 bg-primary/10 p-2 rounded-full h-fit">
                      <ChevronRight className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-primary/5 rounded-3xl p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
              <h3 className="font-serif text-2xl font-bold mb-6 relative z-10">Assine a nossa fornada</h3>
              <p className="text-muted-foreground mb-6 relative z-10">
                Quer receber pão quentinho todo dia sem sair de casa? Conheça nossos planos mensais de assinatura.
              </p>
              <Button className="w-full text-lg h-12 rounded-xl relative z-10">
                Ver planos
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info & Contact */}
      <section id="contato" className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-4xl font-bold mb-8">Venha nos visitar</h2>
              
              <div className="space-y-8 text-lg">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold">Horário de Funcionamento</h4>
                    <div className="text-muted-foreground mt-1 space-y-1">
                      <p>Segunda a Sexta: 6h às 19h</p>
                      <p>Sábado: 6h às 14h</p>
                      <p>Domingo: 7h às 12h</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold">Telefone / Encomendas</h4>
                    <p className="text-muted-foreground">(11) 3456-7890</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-secondary/30 p-8 rounded-3xl border border-border/50">
                <h3 className="font-serif text-2xl font-bold mb-6">Mande uma mensagem</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nome</label>
                    <Input placeholder="Seu nome" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Telefone</label>
                    <Input placeholder="(11) 99999-9999" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mensagem</label>
                    <Textarea placeholder="Como podemos ajudar?" className="bg-background min-h-[120px]" />
                  </div>
                  <Button type="submit" className="w-full h-12 text-lg mt-2">Enviar Mensagem</Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-center md:text-left">
            <img src={logoImg} alt="Forno Dourado" className="h-12 w-12 object-contain rounded-full" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-primary mb-1">Forno Dourado</h2>
              <p className="text-gray-400 text-sm">Tradição de família desde 1985.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          <div className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Padaria do Bairro. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
