// dataService.js
import { DATA_LIBRARY } from '../data/data-library';

// Simula delay de rede (mock)
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// URL base da API (produção)
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.seuservico.com';

// Controle: mock ou produção
const USE_MOCK = import.meta.env.MODE === 'development' || import.meta.env.VITE_USE_MOCK === 'true';

/**
 * Busca dados do mock ou via fetch real.
 * @param {string} collection - nome do grupo de dados (ex: 'photos', 'userProfiles', etc)
 * @param {number|string} id - identificador do dado
 */
const fetchOrMock = async (collection, id) => {
    
    if (USE_MOCK) {
        await delay();
        const data = DATA_LIBRARY[collection]?.[id];
        if (!data) throw new Error(`Mock: ${collection} com ID ${id} não encontrado`);
        return data;
    }

    // Produção: usa fetch real
    const url = `${BASE_URL}/${collection}/${id}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Erro ao buscar ${collection} com ID ${id}: ${response.status}`);
    }

    const data = await response.json();
    return data;
};

// Métodos de acesso padronizados
export const userProfile = (id) => fetchOrMock('userProfiles', id);
export const chamadaPessoal = (id) => fetchOrMock('chamadasPessoais', id);
export const procurandoPor = (id) => fetchOrMock('procurandoPor', id);
export const disponibilidades = (id) => fetchOrMock('disponibilidades', id);
export const contatos = (id) => fetchOrMock('contatos', id);
export const badges = (id) => fetchOrMock('badges', id);
export const profileStats = (id) => fetchOrMock('profileStats', id);
export const amigos = (id) => fetchOrMock('amigos', id);
export const aboutData = (id) => fetchOrMock('aboutData', id);
export const feedPosts = (id) => fetchOrMock('feedPosts', id);
export const photos = (id) => fetchOrMock('photos', id);
export const videos = (id) => fetchOrMock('videos', id);
export const messages = (id) => fetchOrMock('messages', id);
export const padrinhoseCertificadores = (id) => fetchOrMock('padrinhoseCertificadores', id);

// Exemplo com lógica especial (mantém compatibilidade simulada)
export const compatibilidade = async (id) => {

    if (USE_MOCK) {

        await delay();

        const compatibilityData = {
            1: { percentage: 78 },
            2: { percentage: 85 },
            3: { percentage: 62 },
            4: { percentage: 91 },
            5: { percentage: 73 },
        };

        return compatibilityData[id] || { percentage: Math.floor(Math.random() * 40) + 60 };
    }

    const url = `${BASE_URL}/compatibilidade/${id}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Erro ao buscar compatibilidade com ID ${id}`);
    return response.json();
};

// Exporta como objeto
const DataService = {
    userProfile,
    chamadaPessoal,
    procurandoPor,
    disponibilidades,
    contatos,
    badges,
    profileStats,
    amigos,
    aboutData,
    feedPosts,
    photos,
    videos,
    messages,
    padrinhoseCertificadores,
    compatibilidade,
};

export default DataService;
