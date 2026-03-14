import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="d-flex align-items-center home-hero">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="badge text-uppercase mb-3 px-3 py-2 home-hero-badge">
              A evolucao comeca aqui
            </span>

            <h1 className="home-hero-title">
              Transforme seu corpo e sua mente com a{" "}
              <span className="home-hero-title-destaque">Fit-me</span>
            </h1>

            <p className="mt-3 mb-4 home-hero-desc">
              Registre seus treinos, acompanhe sua evolucao de carga e visualize
              seu progresso com graficos interativos. Tudo em um so lugar.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <Link
                to="/cadastro"
                className="btn btn-primary px-4 py-2 home-hero-btn-primary"
              >
                Comece sua jornada
              </Link>
              <a
                href="#features"
                className="btn btn-light px-4 py-2 home-hero-btn-secondary"
              >
                Ver funcionalidades
              </a>
            </div>

            <div className="d-flex align-items-center gap-2 mt-4">
              <div className="d-flex">
                {["#0d6efd", "#1a1a2e", "#6c757d"].map((color, i) => (
                  <div
                    key={i}
                    className="home-hero-avatar"
                    style={{
                      backgroundColor: color,
                      marginLeft: i === 0 ? 0 : -8,
                    }}
                  />
                ))}
              </div>
              <span className="home-hero-alunos">
                Mais de 10.000 alunos ativos
              </span>
            </div>
          </div>

          <div className="col-lg-6 d-flex justify-content-center">
            <div className="home-hero-placeholder">Imagem em breve</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="#0d6efd"
          viewBox="0 0 16 16"
        >
          <path d="M1 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V2zM1 7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V7zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V7zM1 12a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2z" />
        </svg>
      ),
      title: "Treinos Personalizados",
      description:
        "Registre seus treinos com exercicios, series e cargas. Organize sua rotina de forma simples e eficiente.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="#0d6efd"
          viewBox="0 0 16 16"
        >
          <path d="M11 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h1V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7h1V2z" />
        </svg>
      ),
      title: "Graficos de Evolucao",
      description:
        "Acompanhe cada conquista com dados visuais. Veja a evolucao da sua carga por exercicio ao longo do tempo.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="#0d6efd"
          viewBox="0 0 16 16"
        >
          <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z" />
          <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
        </svg>
      ),
      title: "Historico Completo",
      description:
        "Acesse todos os seus treinos anteriores. Saiba exatamente o que treinou em cada dia e como evoluiu.",
    },
  ];

  return (
    <section id="features" className="py-5 home-features">
      <div className="container py-4">
        <div className="text-center mb-5">
          <h2 className="home-features-title">
            Tudo o que voce precisa para evoluir
          </h2>
          <p className="text-secondary mx-auto mt-2 home-features-subtitle">
            Nossa plataforma oferece as melhores ferramentas para voce atingir
            seus objetivos.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature, i) => (
            <div key={i} className="col-md-4">
              <div className="card border h-100 p-4 home-features-card">
                <div className="d-flex align-items-center justify-content-center mb-3 home-features-icon-wrap">
                  {feature.icon}
                </div>
                <h5 className="mb-2 home-features-card-title">
                  {feature.title}
                </h5>
                <p className="text-secondary mb-0 home-features-card-desc">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ana Silva",
      time: "2 meses atras",
      text: "O Fit-me mudou completamente minha rotina. Os treinos sao faceis de registrar e ver minha evolucao nos graficos me motiva demais.",
      stars: 5,
    },
    {
      name: "Carlos Souza",
      time: "1 mes atras",
      text: "Finalmente um app simples e direto ao ponto. Sem complicacao, so o que importa: meus treinos e minha evolucao.",
      stars: 5,
    },
  ];

  return (
    <section className="py-5 home-testimonials">
      <div className="container py-4">
        <h2 className="text-center mb-5 home-testimonials-title">
          O que nossos alunos dizem
        </h2>

        <div className="row g-4 justify-content-center">
          {testimonials.map((t, i) => (
            <div key={i} className="col-md-5">
              <div className="card border-0 shadow-sm h-100 p-4 home-testimonials-card">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-3">
                    <div className="home-testimonials-avatar">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="mb-0 fw-semibold home-testimonials-name">
                        {t.name}
                      </p>
                      <p className="mb-0 text-secondary home-testimonials-time">
                        {t.time}
                      </p>
                    </div>
                  </div>
                  <div className="d-flex gap-1">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <svg
                        key={j}
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        fill="#ffc107"
                        viewBox="0 0 16 16"
                      >
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-secondary mb-0 home-testimonials-text">
                  "{t.text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="py-5 home-cta">
      <div className="container py-4 text-center">
        <h2 className="text-white mb-3 home-cta-title">
          Pronto para sua melhor versao?
        </h2>
        <p className="mb-4 mx-auto home-cta-desc">
          Junte-se a milhares de pessoas que ja transformaram suas vidas com o
          Fit-me.
        </p>
        <Link to="/cadastro" className="btn btn-light px-5 py-2 home-cta-btn">
          Comece agora gratuitamente
        </Link>
      </div>
    </section>
  );
}
