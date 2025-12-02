// dataService.js
import { DATA_LIBRARY } from '../data/data-library';

// Simula delay de rede
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Busca dados do perfil do usuário
export const userProfile = async (id) => {
    await delay();
    const profile = DATA_LIBRARY.userProfiles[id];

    if (!profile) {
        throw new Error(`Perfil com ID ${id} não encontrado`);
    }

    return profile;
};

// Busca chamada pessoal
export const chamadaPessoal = async (id) => {
    await delay();
    const chamada = DATA_LIBRARY.chamadasPessoais[id];

    if (!chamada) {
        throw new Error(`Chamada pessoal com ID ${id} não encontrada`);
    }

    return chamada;
};

// Busca procurando por
export const procurandoPor = async (id) => {
    await delay();
    const procurando = DATA_LIBRARY.procurandoPor[id];

    if (!procurando) {
        throw new Error(`Procurando por com ID ${id} não encontrado`);
    }

    return procurando;
};

// Busca disponibilidades
export const disponibilidades = async (id) => {
    await delay();
    const disponibilidades = DATA_LIBRARY.disponibilidades[id];

    if (!disponibilidades) {
        throw new Error(`Disponibilidades com ID ${id} não encontradas`);
    }

    return disponibilidades;
};

// Busca contatos
export const contatos = async (id) => {
    await delay();
    const contatos = DATA_LIBRARY.contatos[id];

    if (!contatos) {
        throw new Error(`Contatos com ID ${id} não encontrados`);
    }

    return contatos;
};

// Busca badges
export const badges = async (id) => {
    await delay();
    const badges = DATA_LIBRARY.badges[id];

    if (!badges) {
        throw new Error(`Badges com ID ${id} não encontrados`);
    }

    return badges;
};

// Busca estatísticas do perfil
export const profileStats = async (id) => {
    await delay();
    const stats = DATA_LIBRARY.profileStats[id];

    if (!stats) {
        throw new Error(`Estatísticas com ID ${id} não encontradas`);
    }

    return stats;
};

// Busca amigos
export const amigos = async (id) => {
    await delay();
    const amigos = DATA_LIBRARY.amigos[id];

    if (!amigos) {
        throw new Error(`Amigos com ID ${id} não encontrados`);
    }

    return amigos;
};

// Busca dados da aba sobre
export const aboutData = async (id) => {
    await delay();
    const about = DATA_LIBRARY.aboutData[id];

    if (!about) {
        throw new Error(`Dados sobre com ID ${id} não encontrados`);
    }

    return about;
};

// Busca posts do feed
export const feedPosts = async (id) => {
    await delay();
    const posts = DATA_LIBRARY.feedPosts[id];

    if (!posts) {
        throw new Error(`Posts com ID ${id} não encontrados`);
    }

    return posts;
};

// Busca fotos
export const photos = async (id) => {
    
console.log('serviço executado', id);

    await delay();
    
    const photos = DATA_LIBRARY.photos[id];

    if (!photos) {
        throw new Error(`Fotos com ID ${id} não encontradas`);
    }

    return photos;
};

// Busca vídeos
export const videos = async (id) => {
    await delay();
    const videos = DATA_LIBRARY.videos[id];

    if (!videos) {
        throw new Error(`Vídeos com ID ${id} não encontrados`);
    }

    return videos;
};

// Busca mensagens
export const messages = async (id) => {
    await delay();
    const messages = DATA_LIBRARY.messages[id];

    if (!messages) {
        throw new Error(`Mensagens com ID ${id} não encontradas`);
    }

    return messages;
};

// Busca padrinhos e certificadores
export const padrinhoseCertificadores = async (id) => {
    await delay();
    const data = DATA_LIBRARY.padrinhoseCertificadores[id];

    if (!data) {
        throw new Error(`Padrinhos e certificadores com ID ${id} não encontrados`);
    }

    return data;
};

// Busca compatibilidade
export const compatibilidade = async (id) => {

    await delay();

    // Simula dados de compatibilidade que viriam da DATA_LIBRARY
    const compatibilityData = {
        1: { percentage: 78 },
        2: { percentage: 85 },
        3: { percentage: 62 },
        4: { percentage: 91 },
        5: { percentage: 73 }
    };

    const data = compatibilityData[id];

    if (!data) {
        // Gera valor aleatório se não encontrar o ID
        return { percentage: Math.floor(Math.random() * 40) + 60 };
    }

    return data;
};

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


/**
 * ?Exemploos de utilização
 * 
 
// Import individual
import { userProfile, chamadaPessoal } from "./dataService";

const dados = await userProfile(1);
const chamada = await chamadaPessoal(1);

// Ou import completo
import DataService from "./dataService";

const dados = await DataService.userProfile(1);

*/