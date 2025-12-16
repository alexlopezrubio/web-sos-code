'use client';

import { useState } from 'react';

const faqs = [
  {
    question: '¿Qué plataformas de ecommerce manejáis?',
    answer: 'Nos especializamos principalmente en Magento Open Source y Adobe Commerce Cloud (Magento Cloud). También trabajamos con WooCommerce, Shopify y desarrollo de sitios corporativos y SaaS.',
  },
  {
    question: '¿Ofrecéis soporte urgente?',
    answer: 'Sí, ofrecemos soporte urgente con respuesta en 24-48 horas. Disponemos de planes de retainer mensual y bolsas de horas para urgencias.',
  },
  {
    question: '¿Cómo funciona el proceso de trabajo?',
    answer: 'Trabajamos en 4 fases: diagnóstico, plan de acción, ejecución y monitoreo. Mantenemos comunicación constante y metodología ágil.',
  },
  {
    question: '¿Trabajáis con agencias?',
    answer: 'Sí, colaboramos frecuentemente con agencias que necesitan subcontratar desarrollo y soporte técnico especializado en Magento Cloud.',
  },
  {
    question: '¿Qué incluye un plan de soporte mensual?',
    answer: 'Incluye monitoreo 24/7, actualizaciones de seguridad, soporte prioritario, y mantenimiento proactivo de tu plataforma.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Preguntas Frecuentes
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Resolvemos tus dudas más comunes
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 bg-white overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <svg
                    className={`h-5 w-5 text-gray-500 transition-transform ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

