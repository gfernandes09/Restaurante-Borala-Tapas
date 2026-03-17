"use client";

import { useSiteLanguage } from "@/hooks/useSiteLanguage";

export default function PrivacyPolicyPage() {
  const { language } = useSiteLanguage("pt");

  const content =
    language === "pt"
      ? {
          title: "Política de Privacidade",
          section1: "1. Responsável pelo Tratamento",
          section1Text:
            "O Boralá Tapas & Petiscos é a entidade responsável pelo tratamento dos dados pessoais recolhidos através deste website.",
          section2: "2. Dados Recolhidos",
          section2Text:
            "Podemos recolher dados de contacto fornecidos de forma voluntária, como nome, e-mail e telefone, quando submete pedidos de reserva ou contacto.",
          section3: "3. Finalidade",
          section3Text:
            "Os dados são utilizados para gestão de reservas, resposta a pedidos de contacto, melhoria do serviço e cumprimento de obrigações legais aplicáveis.",
          section4: "4. Partilha de Dados",
          section4Text:
            "Não vendemos dados pessoais. A partilha de dados pode ocorrer apenas com prestadores estritamente necessários para o funcionamento do website e da operação do restaurante.",
          section5: "5. Conservação",
          section5Text:
            "Conservamos os dados apenas pelo período necessário para as finalidades descritas ou pelos prazos legalmente exigidos.",
          section6: "6. Direitos do Titular",
          section6Text:
            "Nos termos da lei aplicável, pode solicitar acesso, retificação, apagamento, limitação ou oposição ao tratamento dos seus dados pessoais.",
          section7: "7. Contacto",
          section7Text:
            "Para qualquer questão relacionada com privacidade, pode contactar-nos através de costaetorres2024@hotmail.com.",
        }
      : {
          title: "Privacy Policy",
          section1: "1. Data Controller",
          section1Text:
            "Boralá Tapas & Petiscos is the entity responsible for processing personal data collected through this website.",
          section2: "2. Data Collected",
          section2Text:
            "We may collect contact data provided voluntarily, such as name, email and phone number, when you submit reservation or contact requests.",
          section3: "3. Purpose",
          section3Text:
            "Data is used for reservation management, replying to contact requests, improving our service and complying with applicable legal obligations.",
          section4: "4. Data Sharing",
          section4Text:
            "We do not sell personal data. Data sharing may occur only with service providers strictly necessary for website operation and restaurant operations.",
          section5: "5. Retention",
          section5Text:
            "We retain data only for the period necessary for the purposes described or for legally required retention periods.",
          section6: "6. Data Subject Rights",
          section6Text:
            "Under applicable law, you may request access, rectification, erasure, restriction or objection regarding the processing of your personal data.",
          section7: "7. Contact",
          section7Text:
            "For any privacy-related question, you may contact us at costaetorres2024@hotmail.com.",
        };

  return (
    <main className="min-h-screen bg-[#F6F0E4] px-6 py-24 text-black md:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-10 font-serif text-4xl md:text-5xl">{content.title}</h1>

        <div className="space-y-8 text-sm leading-relaxed md:text-base">
          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section1}</h2>
            <p>{content.section1Text}</p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section2}</h2>
            <p>{content.section2Text}</p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section3}</h2>
            <p>{content.section3Text}</p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section4}</h2>
            <p>{content.section4Text}</p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section5}</h2>
            <p>{content.section5Text}</p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section6}</h2>
            <p>{content.section6Text}</p>
          </section>

          <section>
            <h2 className="mb-2 font-serif text-2xl">{content.section7}</h2>
            <p>{content.section7Text}</p>
          </section>
        </div>
      </div>
    </main>
  );
}

