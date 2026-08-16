import React, { useState } from 'react';
import {
  Type,
  Sparkles,
  Save,
  CheckCircle2,
  RotateCcw,
  Plus,
  Trash2,
  Star,
  ShieldCheck,
  Layout,
  MessageSquare,
  BookOpen,
  Phone,
  Sliders,
  HelpCircle
} from 'lucide-react';
import { HomePageContent, BenefitItem, TestimonialItem } from '../../../types';
import { INITIAL_HOME_PAGE_CONTENT } from '../../../data/initialData';

interface ContentEditorTabProps {
  content: HomePageContent;
  onSaveContent: (content: HomePageContent) => Promise<void>;
}

export const ContentEditorTab: React.FC<ContentEditorTabProps> = ({
  content,
  onSaveContent
}) => {
  const [formData, setFormData] = useState<HomePageContent>({ ...content });
  const [activeSection, setActiveSection] = useState<string>('announcement');
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSaveContent(formData);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Erro ao salvar os textos e seções da página inicial.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetToDefault = () => {
    if (
      window.confirm(
        'Tem certeza que deseja restaurar os textos originais da página inicial?'
      )
    ) {
      setFormData({ ...INITIAL_HOME_PAGE_CONTENT });
    }
  };

  const currentBenefits = formData.benefits || formData.benefitsList || [];
  const currentTestimonials = formData.testimonials || formData.testimonialsList || [];

  // Handlers for Benefits
  const handleAddBenefit = () => {
    const newBenefit: BenefitItem = {
      id: Date.now().toString(),
      iconName: 'Sparkles',
      title: 'Novo Diferencial',
      description: 'Descrição do diferencial do ateliê'
    };
    const updated = [...currentBenefits, newBenefit];
    setFormData({
      ...formData,
      benefits: updated,
      benefitsList: updated
    });
  };

  const handleUpdateBenefit = (
    index: number,
    field: keyof BenefitItem,
    value: string
  ) => {
    const updated = [...currentBenefits];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({
      ...formData,
      benefits: updated,
      benefitsList: updated
    });
  };

  const handleRemoveBenefit = (index: number) => {
    const updated = currentBenefits.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      benefits: updated,
      benefitsList: updated
    });
  };

  // Handlers for Testimonials
  const handleAddTestimonial = () => {
    const newTestimonial: TestimonialItem = {
      id: Date.now().toString(),
      name: 'Nome do Cliente',
      role: 'Cliente Verificado',
      location: 'São Paulo - SP',
      comment: 'Excelente experiência! O acabamento é impecável e o envio foi muito rápido.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      productPurchased: 'Gamela Artesanal de Madeira Nobre'
    };
    const updated = [...currentTestimonials, newTestimonial];
    setFormData({
      ...formData,
      testimonials: updated,
      testimonialsList: updated
    });
  };

  const handleUpdateTestimonial = (
    index: number,
    field: keyof TestimonialItem,
    value: any
  ) => {
    const updated = [...currentTestimonials];
    const item = { ...updated[index], [field]: value };
    if (field === 'avatar' || field === 'avatarUrl') {
      item.avatar = value;
      item.avatarUrl = value;
    }
    updated[index] = item;
    setFormData({
      ...formData,
      testimonials: updated,
      testimonialsList: updated
    });
  };

  const handleRemoveTestimonial = (index: number) => {
    const updated = currentTestimonials.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      testimonials: updated,
      testimonialsList: updated
    });
  };

  const sectionTabs = [
    { id: 'announcement', label: 'Barra de Topo & Hero', icon: Sliders },
    { id: 'benefits', label: 'Diferenciais & Vantagens', icon: Sparkles },
    { id: 'categories', label: 'Seção de Coleções', icon: Layout },
    { id: 'products', label: 'Seção da Vitrine', icon: Layout },
    { id: 'about', label: 'Nossa História / Sobre', icon: BookOpen },
    { id: 'testimonials', label: 'Depoimentos & Selos', icon: MessageSquare },
    { id: 'contact', label: 'Contato & Rodapé', icon: Phone }
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E8D9C5] p-6 sm:p-8 max-w-4xl shadow-xs">
      {/* Header */}
      <div className="border-b border-[#E8D9C5] pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif font-bold text-lg text-[#7A5C3A] flex items-center gap-2">
            <Type className="w-5 h-5 text-[#C4A574]" />
            Editor de Conteúdo da Página Inicial
          </h3>
          <p className="text-xs text-[#4A3C2A]/70 mt-1">
            Edite todos os textos, títulos, slogans, depoimentos e chamadas da página inicial em tempo real
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetToDefault}
            className="px-3 py-2 rounded-xl border border-[#E8D9C5] text-[#7A5C3A] hover:bg-[#F9F5F0] text-xs font-semibold flex items-center gap-1.5 transition-colors"
            title="Restaurar textos padrão"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restaurar Padrão</span>
          </button>
        </div>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-[#E8D9C5]/60 no-scrollbar">
        {sectionTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-[#7A5C3A] text-white shadow-xs'
                  : 'bg-[#F9F5F0] text-[#4A3C2A] hover:bg-[#E8D9C5]/50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#C4A574]' : 'text-[#7A5C3A]'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* TAB 1: Announcement & Hero */}
        {activeSection === 'announcement' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                    Barra de Notificação do Topo
                  </h4>
                  <p className="text-[11px] text-[#4A3C2A]/70">
                    Aparece no topo fixo acima do menu em computadores e celulares
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.announcementActive ?? true}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        announcementActive: e.target.checked
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#7A5C3A]"></div>
                  <span className="ml-2 text-xs font-medium text-[#4A3C2A]">
                    {formData.announcementActive ? 'Ativa' : 'Oculta'}
                  </span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Selo / Tag em Destaque
                  </label>
                  <input
                    type="text"
                    value={formData.announcementTag || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, announcementTag: e.target.value })
                    }
                    placeholder="Ex: Destaque Oficial"
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Mensagem da Barra
                  </label>
                  <input
                    type="text"
                    value={formData.announcementText || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, announcementText: e.target.value })
                    }
                    placeholder="Ex: Frete Grátis para todo o Brasil em compras acima de R$ 199"
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] space-y-4">
              <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                Hero Carousel (Banner Principal)
              </h4>
              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Tag Flutuante Superior nos Banners
                </label>
                <input
                  type="text"
                  value={formData.heroTag || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, heroTag: e.target.value })
                  }
                  placeholder="Ex: Arte e Torno Artesanatos • Feito com Amor"
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>
              <p className="text-[11px] text-[#4A3C2A]/70">
                💡 Dica: Para adicionar ou alterar as fotos e títulos dos slides do banner, use a aba <strong>Banners Rotativos</strong> no menu lateral.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: Benefits Section */}
        {activeSection === 'benefits' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                  Diferenciais & Vantagens (Abaixo do Banner)
                </h4>
                <p className="text-[11px] text-[#4A3C2A]/70">
                  Cartões de destaque com selos de credibilidade e atendimento
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddBenefit}
                className="px-3 py-1.5 bg-[#7A5C3A] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[#5E4427] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Adicionar Diferencial
              </button>
            </div>

            <div className="space-y-3">
              {(formData.benefits || []).map((benefit, idx) => (
                <div
                  key={benefit.id || idx}
                  className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] flex flex-col sm:flex-row items-start sm:items-center gap-3"
                >
                  <div className="w-full sm:w-1/4">
                    <label className="block text-[10px] font-semibold text-[#4A3C2A]/80 mb-1">
                      Ícone
                    </label>
                    <select
                      value={benefit.iconName}
                      onChange={(e) =>
                        handleUpdateBenefit(idx, 'iconName', e.target.value)
                      }
                      className="w-full px-2.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                    >
                      <option value="Sparkles">✨ Sparkles (Brilho/Autoral)</option>
                      <option value="ShieldCheck">🛡️ ShieldCheck (Segurança)</option>
                      <option value="Truck">🚚 Truck (Entrega)</option>
                      <option value="RefreshCw">🔄 RefreshCw (Garantia)</option>
                      <option value="Heart">❤️ Heart (Carinho/Afeto)</option>
                      <option value="Award">🏆 Award (Qualidade)</option>
                    </select>
                  </div>

                  <div className="w-full sm:w-1/3">
                    <label className="block text-[10px] font-semibold text-[#4A3C2A]/80 mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      value={benefit.title}
                      onChange={(e) =>
                        handleUpdateBenefit(idx, 'title', e.target.value)
                      }
                      className="w-full px-2.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                    />
                  </div>

                  <div className="w-full sm:flex-1">
                    <label className="block text-[10px] font-semibold text-[#4A3C2A]/80 mb-1">
                      Descrição Curta
                    </label>
                    <input
                      type="text"
                      value={benefit.description}
                      onChange={(e) =>
                        handleUpdateBenefit(idx, 'description', e.target.value)
                      }
                      className="w-full px-2.5 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveBenefit(idx)}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors mt-auto self-end sm:self-center"
                    title="Remover"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Categories Section */}
        {activeSection === 'categories' && (
          <div className="space-y-4 p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] animate-fadeIn">
            <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
              Cabeçalho da Seção de Coleções & Categorias
            </h4>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Selo Superior (Badge)
              </label>
              <input
                type="text"
                value={formData.categoriesBadge || ''}
                onChange={(e) =>
                  setFormData({ ...formData, categoriesBadge: e.target.value })
                }
                placeholder="Ex: Curadoria em Madeira"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Título Principal
              </label>
              <input
                type="text"
                value={formData.categoriesTitle || ''}
                onChange={(e) =>
                  setFormData({ ...formData, categoriesTitle: e.target.value })
                }
                placeholder="Ex: Coleções Feitas à Mão no Torno"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Subtítulo Explicativo
              </label>
              <input
                type="text"
                value={formData.categoriesSubtitle || ''}
                onChange={(e) =>
                  setFormData({ ...formData, categoriesSubtitle: e.target.value })
                }
                placeholder="Ex: Peças exclusivas em madeiras nobres, esculpidas com mestria..."
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <p className="text-[11px] text-[#4A3C2A]/70 pt-2">
              💡 Para adicionar, renomear ou trocar as fotos dos cards de categorias, utilize a aba <strong>Categorias da Vitrine</strong>.
            </p>
          </div>
        )}

        {/* TAB 4: Products Section */}
        {activeSection === 'products' && (
          <div className="space-y-4 p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] animate-fadeIn">
            <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
              Cabeçalho da Vitrine de Produtos
            </h4>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Selo Superior (Badge)
              </label>
              <input
                type="text"
                value={formData.productsBadge || ''}
                onChange={(e) =>
                  setFormData({ ...formData, productsBadge: e.target.value })
                }
                placeholder="Ex: Peças Torneadas Disponíveis"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Título Principal
              </label>
              <input
                type="text"
                value={formData.productsTitle || ''}
                onChange={(e) =>
                  setFormData({ ...formData, productsTitle: e.target.value })
                }
                placeholder="Ex: Vitrine do Ateliê"
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Subtítulo Explicativo
              </label>
              <input
                type="text"
                value={formData.productsSubtitle || ''}
                onChange={(e) =>
                  setFormData({ ...formData, productsSubtitle: e.target.value })
                }
                placeholder="Ex: Cada item é uma obra de arte única pronta para valorizar sua casa..."
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>
          </div>
        )}

        {/* TAB 5: About Section */}
        {activeSection === 'about' && (
          <div className="space-y-4 p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] animate-fadeIn">
            <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
              Seção "Nossa História & Mestria em Madeira"
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Selo Superior (Badge)
                </label>
                <input
                  type="text"
                  value={formData.aboutBadge || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutBadge: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Selo de Experiência (Card Flutuante)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.aboutExperienceYears || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        aboutExperienceYears: e.target.value
                      })
                    }
                    placeholder="100% Autoral"
                    className="w-1/2 px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                  <input
                    type="text"
                    value={formData.aboutExperienceSubtitle || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        aboutExperienceSubtitle: e.target.value
                      })
                    }
                    placeholder="Feito com dedicação"
                    className="w-1/2 px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Título Principal
              </label>
              <input
                type="text"
                value={formData.aboutTitle || ''}
                onChange={(e) =>
                  setFormData({ ...formData, aboutTitle: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Primeiro Parágrafo
              </label>
              <textarea
                rows={3}
                value={formData.aboutParagraph1 || ''}
                onChange={(e) =>
                  setFormData({ ...formData, aboutParagraph1: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                Segundo Parágrafo
              </label>
              <textarea
                rows={3}
                value={formData.aboutParagraph2 || ''}
                onChange={(e) =>
                  setFormData({ ...formData, aboutParagraph2: e.target.value })
                }
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  URL da Foto Principal
                </label>
                <input
                  type="url"
                  value={formData.aboutImageUrl1 || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutImageUrl1: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  URL da Foto Secundária
                </label>
                <input
                  type="url"
                  value={formData.aboutImageUrl2 || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutImageUrl2: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none focus:border-[#7A5C3A]"
                />
              </div>
            </div>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E8D9C5]/80">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#7A5C3A]">
                  Pilar 1 (Madeiras Nobres)
                </label>
                <input
                  type="text"
                  placeholder="Título"
                  value={formData.aboutPillar1Title || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutPillar1Title: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                />
                <textarea
                  rows={2}
                  placeholder="Descrição"
                  value={formData.aboutPillar1Desc || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutPillar1Desc: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#7A5C3A]">
                  Pilar 2 (Torno de Precisão)
                </label>
                <input
                  type="text"
                  placeholder="Título"
                  value={formData.aboutPillar2Title || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutPillar2Title: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                />
                <textarea
                  rows={2}
                  placeholder="Descrição"
                  value={formData.aboutPillar2Desc || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, aboutPillar2Desc: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: Testimonials & Trust Badges */}
        {activeSection === 'testimonials' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Header info */}
            <div className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] space-y-4">
              <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                Cabeçalho da Seção de Depoimentos
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Selo Superior (Badge)
                  </label>
                  <input
                    type="text"
                    value={formData.testimonialsBadge || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, testimonialsBadge: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Título da Seção
                  </label>
                  <input
                    type="text"
                    value={formData.testimonialsTitle || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, testimonialsTitle: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Subtítulo
                </label>
                <input
                  type="text"
                  value={formData.testimonialsSubtitle || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, testimonialsSubtitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                />
              </div>

              {/* Trust Badges Toggle */}
              <div className="pt-2 border-t border-[#E8D9C5] flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#4A3C2A]">
                    Exibir Selos Oficiais de Segurança (Google Safe, SSL, Pagamento Seguro)?
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.trustBadgesActive ?? true}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        trustBadgesActive: e.target.checked
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#7A5C3A]"></div>
                </label>
              </div>
            </div>

            {/* Testimonials List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                  Depoimentos de Clientes ({formData.testimonials?.length || 0})
                </h4>
                <button
                  type="button"
                  onClick={handleAddTestimonial}
                  className="px-3 py-1.5 bg-[#7A5C3A] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[#5E4427] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar Depoimento
                </button>
              </div>

              <div className="space-y-4">
                {(formData.testimonials || []).map((t, idx) => (
                  <div
                    key={t.id || idx}
                    className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#7A5C3A]">
                        Depoimento #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTestimonial(idx)}
                        className="text-rose-600 hover:text-rose-800 text-xs font-semibold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Excluir
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-[#4A3C2A] mb-1">
                          Nome do Cliente
                        </label>
                        <input
                          type="text"
                          value={t.name}
                          onChange={(e) =>
                            handleUpdateTestimonial(idx, 'name', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#4A3C2A] mb-1">
                          Localização / Cidade
                        </label>
                        <input
                          type="text"
                          value={t.location || ''}
                          onChange={(e) =>
                            handleUpdateTestimonial(idx, 'location', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#4A3C2A] mb-1">
                          Produto Adquirido
                        </label>
                        <input
                          type="text"
                          value={t.productPurchased || ''}
                          onChange={(e) =>
                            handleUpdateTestimonial(
                              idx,
                              'productPurchased',
                              e.target.value
                            )
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-[#4A3C2A] mb-1">
                        Texto do Depoimento
                      </label>
                      <textarea
                        rows={2}
                        value={t.comment}
                        onChange={(e) =>
                          handleUpdateTestimonial(idx, 'comment', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-[#4A3C2A] mb-1">
                          Foto / Avatar (URL)
                        </label>
                        <input
                          type="url"
                          value={t.avatarUrl || ''}
                          onChange={(e) =>
                            handleUpdateTestimonial(idx, 'avatarUrl', e.target.value)
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-[#4A3C2A] mb-1">
                          Avaliação (Estrelas de 1 a 5)
                        </label>
                        <select
                          value={t.rating || 5}
                          onChange={(e) =>
                            handleUpdateTestimonial(
                              idx,
                              'rating',
                              Number(e.target.value)
                            )
                          }
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E8D9C5] rounded-lg text-[#4A3C2A] focus:outline-none"
                        >
                          <option value={5}>⭐⭐⭐⭐⭐ (5 Estrelas)</option>
                          <option value={4}>⭐⭐⭐⭐ (4 Estrelas)</option>
                          <option value={3}>⭐⭐⭐ (3 Estrelas)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: Contact & Footer */}
        {activeSection === 'contact' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] space-y-4">
              <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                Seção "Fale Conosco / Encomendas"
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Selo Superior (Badge)
                  </label>
                  <input
                    type="text"
                    value={formData.contactBadge || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, contactBadge: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Título da Seção
                  </label>
                  <input
                    type="text"
                    value={formData.contactTitle || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, contactTitle: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Subtítulo Explicativo
                </label>
                <input
                  type="text"
                  value={formData.contactSubtitle || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, contactSubtitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E8D9C5]">
                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Título no Card de Contato
                  </label>
                  <input
                    type="text"
                    value={formData.contactBoxTitle || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, contactBoxTitle: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                    Texto de Apoio no Card
                  </label>
                  <input
                    type="text"
                    value={formData.contactBoxText || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, contactBoxText: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F9F5F0] rounded-xl border border-[#E8D9C5] space-y-4">
              <h4 className="text-xs font-bold text-[#7A5C3A] uppercase tracking-wider">
                Textos do Rodapé (Footer)
              </h4>

              <div>
                <label className="block text-xs font-semibold text-[#4A3C2A] mb-1">
                  Texto Institucional (Abaixo do Logo)
                </label>
                <textarea
                  rows={2}
                  value={formData.footerDescription || ''}
                  onChange={(e) =>
                    setFormData({ ...formData, footerDescription: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E8D9C5] rounded-xl text-[#4A3C2A] focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Floating / Sticky Save Bar */}
        <div className="pt-4 border-t border-[#E8D9C5] flex items-center justify-between">
          <div className="text-xs text-[#4A3C2A]/70">
            {savedSuccess ? (
              <span className="text-emerald-700 font-bold flex items-center gap-1.5 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4" /> Alterações salvas na página inicial com sucesso!
              </span>
            ) : (
              <span>Clique para aplicar todas as edições em tempo real.</span>
            )}
          </div>

          <button
            id="btn-save-home-content"
            type="submit"
            disabled={isSaving}
            className="px-6 py-3 bg-[#7A5C3A] text-white rounded-xl text-xs font-semibold flex items-center gap-2 hover:bg-[#5E4427] transition-all shadow-md disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Salvando...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-[#C4A574]" />
                <span>Salvar Conteúdo da Página</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};