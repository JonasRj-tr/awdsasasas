import React from 'react';
import { Heart, Sparkles, Palette, Scissors } from 'lucide-react';

interface AboutSectionProps {
  badge?: string;
  title?: string;
  paragraph1?: string;
  paragraph2?: string;
  experienceYears?: string;
  experienceSubtitle?: string;
  imageUrl1?: string;
  imageUrl2?: string;
  pillar1Title?: string;
  pillar1Desc?: string;
  pillar2Title?: string;
  pillar2Desc?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  badge = "Nossa História & Mestria em Madeira",
  title = "Onde o torno, as madeiras nobres e as mãos dão vida a peças eternas",
  paragraph1 = "O Arte e Torno Artesanatos (Artesanatos Marcos Jesus) nasceu da paixão profunda pela marcenaria artística, pelo ofício clássico do torno de madeira e pela nobreza das árvores brasileiras.",
  paragraph2 = "Acreditamos que o verdadeiro luxo reside na autenticidade da madeira maciça torneada à mão. De fruteiras e gamelas esculturais a pilões robustos, tábuas com marchetaria e peças decorativas, cada item é esculpido com precisão milimétrica, revelando veios e nuances únicos de cada tora.",
  experienceYears = "100% Autoral",
  experienceSubtitle = "Feito com dedicação",
  imageUrl1 = "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=800&q=80",
  imageUrl2 = "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80",
  pillar1Title = "Madeiras Nobres",
  pillar1Desc = "Matéria-prima nobre, densa e com tratamento 100% natural atóxico.",
  pillar2Title = "Torno de Precisão",
  pillar2Desc = "Curvas suaves, acabamento sedoso ao toque e durabilidade por gerações."
}) => {
  return (
    <section id="sobre" className="py-20 bg-[#F9F5F0] border-t border-[#E8D9C5]/80 relative overflow-hidden">
      {/* Delicate background blur elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#C4A574]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#7A5C3A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image composition */}
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3">
              <img
                src={imageUrl1}
                alt="Ateliê Arte e Torno Artesanatos"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Secondary floating image */}
            {imageUrl2 && (
              <div className="absolute -bottom-6 -right-6 z-20 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden sm:block">
                <img
                  src={imageUrl2}
                  alt="Processo artesanal minucioso"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            {/* Experience badge */}
            <div className="absolute -top-6 -left-6 z-20 bg-[#7A5C3A] text-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-[#C4A574]" />
              <div>
                <span className="block font-serif text-lg font-bold">{experienceYears}</span>
                <span className="text-[11px] text-[#E8D9C5]">{experienceSubtitle}</span>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C4A574]">
              <Heart className="w-4 h-4 text-[#C4A574]" />
              {badge}
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#7A5C3A] leading-tight">
              {title}
            </h2>

            {paragraph1 && (
              <p className="text-sm sm:text-base text-[#4A3C2A]/85 leading-relaxed whitespace-pre-line">
                {paragraph1}
              </p>
            )}

            {paragraph2 && (
              <p className="text-sm text-[#4A3C2A]/80 leading-relaxed whitespace-pre-line">
                {paragraph2}
              </p>
            )}

            {/* Core Values / Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E8D9C5]">
              {pillar1Title && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E8D9C5] text-[#7A5C3A] flex items-center justify-center flex-shrink-0">
                    <Palette className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-sm text-[#7A5C3A]">{pillar1Title}</h4>
                    {pillar1Desc && <p className="text-xs text-[#4A3C2A]/70">{pillar1Desc}</p>}
                  </div>
                </div>
              )}

              {pillar2Title && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E8D9C5] text-[#7A5C3A] flex items-center justify-center flex-shrink-0">
                    <Scissors className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-sm text-[#7A5C3A]">{pillar2Title}</h4>
                    {pillar2Desc && <p className="text-xs text-[#4A3C2A]/70">{pillar2Desc}</p>}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
