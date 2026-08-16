import React from 'react';
import {
  Heart,
  Package,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  Award,
  Truck,
  Clock,
  CheckCircle,
  Star,
  Trees,
  Flame,
  Feather,
  LucideIcon
} from 'lucide-react';
import { BenefitItem } from '../../types';

interface BenefitsSectionProps {
  benefits?: BenefitItem[];
}

const iconMap: Record<string, LucideIcon> = {
  Heart,
  Package,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  Award,
  Truck,
  Clock,
  CheckCircle,
  Star,
  Trees,
  Flame,
  Feather
};

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ benefits }) => {
  const defaultBenefits: BenefitItem[] = [
    {
      id: 'ben-1',
      iconName: 'Heart',
      title: "100% Feito à Mão",
      description: "Cada detalhe modelado e produzido com cuidado artesanal e matérias-primas selecionadas."
    },
    {
      id: 'ben-2',
      iconName: 'Package',
      title: "Embalagem para Presente",
      description: "Todas as peças são enviadas com embalagem delicada, perfumada e pronta para encantar."
    },
    {
      id: 'ben-3',
      iconName: 'ShieldCheck',
      title: "Envio Cuidadoso",
      description: "Proteção máxima para que sua peça chegue perfeitamente intacta à sua porta."
    },
    {
      id: 'ben-4',
      iconName: 'MessageCircle',
      title: "Atendimento Afetivo",
      description: "Tire dúvidas, personalize detalhes e fale direto com o ateliê pelo WhatsApp oficial."
    }
  ];

  const items = benefits && benefits.length > 0 ? benefits : defaultBenefits;

  return (
    <section className="py-10 bg-[#FDFBF7] border-b border-[#E8D9C5]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((benefit, index) => {
            const Icon = iconMap[benefit.iconName] || Heart;
            return (
              <div
                key={benefit.id || index}
                className="flex items-start gap-4 p-4 rounded-xl bg-[#F9F5F0]/70 border border-[#E8D9C5]/60 hover:border-[#C4A574] hover:shadow-xs transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-[#7A5C3A]/10 text-[#7A5C3A] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-sm text-[#7A5C3A] mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-[#4A3C2A]/80 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
