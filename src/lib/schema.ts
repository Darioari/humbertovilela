import { DOCTOR_INFO, HOME_FAQS, PATHOLOGIES, Pathology } from "@/data/doctor";

export function getHomeJsonLd() {
  const physicianId = `${DOCTOR_INFO.siteUrl}/#physician`;
  const clinicId = `${DOCTOR_INFO.siteUrl}/#clinic`;
  const websiteId = `${DOCTOR_INFO.siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: DOCTOR_INFO.siteUrl,
        name: "Dr. Humberto Vilela — Ortopedia e Cirurgia do Ombro",
        inLanguage: "pt-BR",
        publisher: { "@id": physicianId },
      },
      {
        "@type": "Physician",
        "@id": physicianId,
        name: DOCTOR_INFO.name,
        alternateName: DOCTOR_INFO.shortName,
        url: DOCTOR_INFO.siteUrl,
        image: `${DOCTOR_INFO.siteUrl}/images/clinica-vivant-ribeirao.jpg`,
        description:
          "Médico ortopedista especialista em cirurgia do ombro e cotovelo em Ribeirão Preto, SP. Formação internacional em 7 países, Mestrado pela USP Ribeirão Preto e Especialização pela EPM/UNIFESP.",
        medicalSpecialty: ["Orthopedic", "ShoulderSurgery"],
        identifier: [
          {
            "@type": "PropertyValue",
            propertyID: "CRM-SP",
            value: "92937",
          },
          {
            "@type": "PropertyValue",
            propertyID: "RQE",
            value: "56611",
          },
        ],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "FAMERP - Faculdade de Medicina de São José do Rio Preto" },
          { "@type": "CollegeOrUniversity", name: "UFTM - Universidade Federal do Triângulo Mineiro" },
          { "@type": "CollegeOrUniversity", name: "EPM/UNIFESP - Escola Paulista de Medicina" },
          { "@type": "CollegeOrUniversity", name: "USP - Universidade de São Paulo (Ribeirão Preto)" },
        ],
        memberOf: [
          { "@type": "Organization", name: "SBOT - Sociedade Brasileira de Ortopedia e Traumatologia" },
          { "@type": "Organization", name: "SBCOC - Sociedade Brasileira de Cirurgia do Ombro e Cotovelo" },
        ],
        award: [
          "Prêmio de Melhor Tema Livre — XX Congresso SLAHOC (2014)",
          "Bolsa Internacional DVSE — Alemanha e Áustria (2014)",
        ],
        knowsAbout: PATHOLOGIES.map((p) => p.title),
        telephone: "+55-16-3621-8541",
        worksFor: { "@id": clinicId },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rua Paschoal Bardaro, 1075 - 19º andar, Jardim Botânico",
          addressLocality: "Ribeirão Preto",
          addressRegion: "SP",
          postalCode: "14021-655",
          addressCountry: "BR",
        },
      },
      {
        "@type": "MedicalClinic",
        "@id": clinicId,
        name: `Consultório ${DOCTOR_INFO.shortName} — Clínica Vivant`,
        url: DOCTOR_INFO.siteUrl,
        telephone: "+55-16-3621-8541",
        medicalSpecialty: "Orthopedic",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rua Paschoal Bardaro, 1075 - 19º andar (Edifício Le Monde Avenue), Jardim Botânico",
          addressLocality: "Ribeirão Preto",
          addressRegion: "SP",
          postalCode: "14021-655",
          addressCountry: "BR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -21.2131,
          longitude: -47.8012,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${DOCTOR_INFO.siteUrl}/#faq`,
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function getPathologyJsonLd(pathology: Pathology) {
  const url = `${DOCTOR_INFO.siteUrl}/lesoes/${pathology.slug}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": url,
        url,
        name: `${pathology.title} | ${DOCTOR_INFO.shortName}`,
        description: pathology.summary,
        inLanguage: "pt-BR",
        about: {
          "@type": "MedicalCondition",
          name: pathology.title,
          description: pathology.summary,
          signOrSymptom: pathology.symptoms.map((s) => ({
            "@type": "MedicalSymptom",
            name: s,
          })),
          possibleTreatment: [
            {
              "@type": "MedicalTherapy",
              name: "Tratamento Conservador e Fisioterapia",
              description: pathology.conservativeTreatment,
            },
            {
              "@type": "MedicalProcedure",
              name: "Tratamento Cirúrgico Especializado",
              description: pathology.surgicalTreatment,
            },
          ],
        },
        author: {
          "@type": "Physician",
          "@id": `${DOCTOR_INFO.siteUrl}/#physician`,
          name: DOCTOR_INFO.name,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: DOCTOR_INFO.siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Lesões e Tratamentos",
            item: `${DOCTOR_INFO.siteUrl}/#lesoes`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: pathology.title,
            item: url,
          },
        ],
      },
      ...(pathology.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: pathology.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}
