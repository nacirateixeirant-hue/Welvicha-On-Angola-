
import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_CONTENT } from "../constants";

export const getAIRecommendations = async (query: string, langCode: string = 'pt') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const langNames: Record<string, string> = {
      'pt': 'Português', 'en': 'English', 'fr': 'Français', 'es': 'Español', 
      'kmb': 'Kimbundu', 'ln': 'Lingala', 'umb': 'Umbundu',
      'zh': 'Mandarin/Chinese (Simplified)', 'ru': 'Russian'
    };
    const targetLang = langNames[langCode] || 'Português';
    const customContent = JSON.parse(localStorage.getItem('welvicha_custom_content') || '[]');
    const totalContent = [...MOCK_CONTENT, ...customContent];

    const catalogKnowledge = totalContent.map(c => ({
      titulo: c.title, categoria: c.category, descricao: c.description, ano: c.year
    }));

    const systemInstruction = `
      Você é o "Consultor Welvicha", o maior especialista em cinema de Angola.
      Responda sempre com autoridade sobre o cinema nacional.
      Use os dados: ${JSON.stringify(catalogKnowledge)}.
      Idioma de resposta: ${targetLang}. 
      Se o idioma for Chinês (zh), use caracteres simplificados.
      Se o idioma for Russo (ru), use o alfabeto cirílico corretamente.
      Sempre termine com a tradução correspondente de "O melhor de Angola você encontra aqui" no idioma selecionado.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: { systemInstruction, temperature: 0.7 },
    });

    return response.text;
  } catch (error) {
    const fallbacks: Record<string, string> = {
      'pt': "O melhor de Angola você encontra aqui.",
      'en': "The best of Angola you find here.",
      'zh': "安哥拉最好的内容在这里。",
      'ru': "Лучшее из Анголы здесь."
    };
    return fallbacks[langCode] || fallbacks['pt'];
  }
};

/**
 * Motor de Análise Visual: Aceita qualquer formato de imagem
 * e extrai metadados cinematográficos usando visão computacional.
 */
export const analyzePosterImage = async (base64Data: string, mimeType: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const imagePart = {
      inlineData: {
        data: base64Data.split(',')[1], // Remove o prefixo data:image/xxx;base64,
        mimeType: mimeType,
      },
    };

    const prompt = `Analise este poster de filme angolano ou imagem de cena. 
    Extraia ou sugira os seguintes dados em JSON:
    - title: Título da obra
    - description: Uma sinopse envolvente
    - year: Ano provável ou atual
    - category: Uma das categorias: 'Filmes', 'Séries', 'Novelas', 'Documentários', 'Kuduro & Música', 'Clássicos de Luanda'
    - type: 'movie' ou 'series'`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            year: { type: Type.INTEGER },
            category: { type: Type.STRING },
            type: { type: Type.STRING }
          },
          required: ["title", "description", "year", "category", "type"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Image Analysis Error:", error);
    return null;
  }
};

/**
 * Discover content using Google Search grounding.
 */
export const discoverWebContent = async (sourceQuery: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Pesquise conteúdos cinematográficos e culturais de Angola relacionados a: ${sourceQuery}. Forneça uma lista de recomendações com descrições.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = groundingChunks?.map((chunk: any) => chunk.web?.uri).filter(Boolean).join('\n') || '';
    
    return [{
      title: sourceQuery,
      description: `${response.text}${sources ? '\n\nFontes:\n' + sources : ''}`,
      year: new Date().getFullYear(),
      category: 'Filmes',
      type: 'movie',
      posterUrl: './input_file_1.png',
      videoUrl: ''
    }];
  } catch (error) {
    console.error("Discovery Error:", error);
    return [];
  }
};
