// services/profileMockService.js

// Simula delay de API
const simulateApiDelay = (ms = 800) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data para cada aba do perfil
const MOCK_DATA = {
    
    sobre: {
        isCouple: true, // ou false para perfil individual
        pessoa1: {
            nome: "João Silva",
            informacoesPessoais: {
                genero: {
                    icon: '👤',
                    label: 'Gênero',
                    value: 'Masculino',
                    color: 'text-blue-600'
                },
                orientacao: {
                    icon: '💕',
                    label: 'Orientação',
                    value: 'Heterossexual',
                    color: 'text-pink-600'
                },
                aniversario: {
                    icon: '🎂',
                    label: 'Aniversário',
                    value: '15 de Março de 1996',
                    color: 'text-purple-600'
                }
            },
            habitos: {
                fuma: {
                    icon: '🚬',
                    label: 'Fuma?',
                    value: 'Não',
                    color: 'text-gray-600'
                },
                bebe: {
                    icon: '🍺',
                    label: 'Bebe?',
                    value: 'Socialmente',
                    color: 'text-orange-600'
                }
            },
            aparencia: {
                olhos: {
                    icon: '👁️',
                    label: 'Olhos',
                    value: 'Castanho escuro',
                    color: 'text-green-600'
                },
                pele: {
                    icon: '🧡',
                    label: 'Tom de Pele',
                    value: 'Moreno claro',
                    color: 'text-orange-600'
                },
                cabelo: {
                    icon: '⚫',
                    label: 'Cor do Cabelo',
                    value: 'Preto',
                    color: 'text-gray-800'
                },
                tipoCabelo: {
                    icon: '👤',
                    label: 'Tipos e Tamanho do Cabelo',
                    value: 'Ondulado, Curto',
                    color: 'text-gray-600'
                },
                tipoFisico: {
                    icon: '💪',
                    label: 'Tipo Físico',
                    value: 'Atlético',
                    color: 'text-blue-600'
                },
                altura: {
                    icon: '📏',
                    label: 'Altura',
                    value: '1,78m',
                    color: 'text-blue-600'
                },
                peso: {
                    icon: '⚖️',
                    label: 'Peso',
                    value: '75kg',
                    color: 'text-red-600'
                },
                tatuagem: {
                    icon: '🎨',
                    label: 'Artes no Corpo',
                    value: 'Tatuagem no braço direito',
                    color: 'text-purple-600'
                }
            }
        },
        pessoa2: {
            nome: "Maria Silva",
            informacoesPessoais: {
                genero: {
                    icon: '👤',
                    label: 'Gênero',
                    value: 'Feminino',
                    color: 'text-pink-600'
                },
                orientacao: {
                    icon: '💕',
                    label: 'Orientação',
                    value: 'Heterossexual',
                    color: 'text-pink-600'
                },
                aniversario: {
                    icon: '🎂',
                    label: 'Aniversário',
                    value: '27 de Março de 1998',
                    color: 'text-purple-600'
                }
            },
            habitos: {
                fuma: {
                    icon: '🚬',
                    label: 'Fuma?',
                    value: 'Não fumo',
                    color: 'text-gray-600'
                },
                bebe: {
                    icon: '🍺',
                    label: 'Bebe?',
                    value: 'Bebo Socialmente',
                    color: 'text-orange-600'
                }
            },
            aparencia: {
                olhos: {
                    icon: '👁️',
                    label: 'Olhos',
                    value: 'Castanhos',
                    color: 'text-green-600'
                },
                pele: {
                    icon: '🧡',
                    label: 'Tom de Pele',
                    value: 'Branca',
                    color: 'text-orange-600'
                },
                cabelo: {
                    icon: '⚫',
                    label: 'Cor do Cabelo',
                    value: 'Loira',
                    color: 'text-yellow-600'
                },
                tipoCabelo: {
                    icon: '👤',
                    label: 'Tipos e Tamanho do Cabelo',
                    value: 'Cabelo cacheado, Cabelo altura dos ombros',
                    color: 'text-gray-600'
                },
                tipoFisico: {
                    icon: '💪',
                    label: 'Tipo Físico',
                    value: 'Normal',
                    color: 'text-blue-600'
                },
                altura: {
                    icon: '📏',
                    label: 'Altura',
                    value: '156 cm de altura',
                    color: 'text-blue-600'
                },
                peso: {
                    icon: '⚖️',
                    label: 'Peso',
                    value: '65 kg',
                    color: 'text-red-600'
                },
                tatuagem: {
                    icon: '🎨',
                    label: 'Artes no Corpo',
                    value: 'Piercing na orelha - Piercing no umbigo',
                    color: 'text-purple-600'
                }
            }
        },
        interesses: {
            gostaDe: {
                icon: '❤️',
                label: 'Gosta de',
                value: 'Viajar, programar e esportes radicais.',
                color: 'text-red-600'
            },
            procura: {
                icon: '🔍',
                label: 'Procura',
                value: 'Novas amizades e oportunidades na área tech.',
                color: 'text-blue-600'
            }
        }
    },
    feed: {
        posts: [
            {
                id: 1,
                type: 'status',
                content: 'Acabei de finalizar um projeto incrível em React! 🚀',
                timestamp: '2025-06-20T10:30:00Z',
                likes: 24,
                comments: 8,
                shares: 3
            },
            {
                id: 2,
                type: 'photo',
                content: 'Trilha no final de semana 🏔️',
                imageUrl: 'https://picsum.photos/400/300?random=1',
                timestamp: '2025-06-19T15:45:00Z',
                likes: 45,
                comments: 12,
                shares: 6
            },
            {
                id: 3,
                type: 'link',
                content: 'Artigo interessante sobre as tendências do desenvolvimento web em 2025',
                linkUrl: 'https://example.com/web-trends-2025',
                linkTitle: 'Tendências Web 2025: O que esperar',
                timestamp: '2025-06-18T09:15:00Z',
                likes: 18,
                comments: 5,
                shares: 8
            },
            {
                id: 4,
                type: 'status',
                content: 'Alguém mais viciado em café aqui? ☕ Já no terceiro hoje!',
                timestamp: '2025-06-17T14:20:00Z',
                likes: 32,
                comments: 15,
                shares: 2
            }
        ],
        stats: {
            totalPosts: 127,
            totalLikes: 1842,
            totalComments: 456
        }
    },

    fotos: {
        albums: [
            {
                id: 1,
                name: 'Perfil',
                count: 12,
                thumbnail: 'https://picsum.photos/150/150?random=10',
                photos: [
                    { id: 1, url: 'https://picsum.photos/400/400?random=10', caption: 'Foto do perfil atual' },
                    { id: 2, url: 'https://picsum.photos/400/400?random=11', caption: 'Sessão de fotos profissional' },
                    { id: 3, url: 'https://picsum.photos/400/400?random=12', caption: 'No escritório' }
                ]
            },
            {
                id: 2,
                name: 'Viagens',
                count: 28,
                thumbnail: 'https://picsum.photos/150/150?random=20',
                photos: [
                    { id: 4, url: 'https://picsum.photos/400/300?random=20', caption: 'Machu Picchu, Peru' },
                    { id: 5, url: 'https://picsum.photos/400/300?random=21', caption: 'Praias do Caribe' },
                    { id: 6, url: 'https://picsum.photos/400/300?random=22', caption: 'Aurora Boreal na Islândia' }
                ]
            },
            {
                id: 3,
                name: 'Projetos',
                count: 15,
                thumbnail: 'https://picsum.photos/150/150?random=30',
                photos: [
                    { id: 7, url: 'https://picsum.photos/400/300?random=30', caption: 'Setup de trabalho' },
                    { id: 8, url: 'https://picsum.photos/400/300?random=31', caption: 'Apresentação no meetup' },
                    { id: 9, url: 'https://picsum.photos/400/300?random=32', caption: 'Hackathon 2024' }
                ]
            }
        ],
        recentPhotos: [
            { id: 1, url: 'https://picsum.photos/200/200?random=40', uploadDate: '2025-06-19' },
            { id: 2, url: 'https://picsum.photos/200/200?random=41', uploadDate: '2025-06-18' },
            { id: 3, url: 'https://picsum.photos/200/200?random=42', uploadDate: '2025-06-17' }
        ]
    },

    videos: {
        categories: ['Todos', 'Tutoriais', 'Viagens', 'Pessoal'],
        videos: [
            {
                id: 1,
                title: 'Exemplo 1',
                thumbnail: 'https://picsum.photos/320/180?random=50',
                duration: '15:32',
                views: 2340,
                uploadDate: '2025-06-15',
                category: 'Tutoriais',
                description: 'Neste vídeo ensino como criar componentes React mais eficientes e reutilizáveis.'
            },
            {
                id: 2,
                title: 'ERxemplo 2',
                thumbnail: 'https://picsum.photos/320/180?random=51',
                duration: '8:45',
                views: 891,
                uploadDate: '2025-06-10',
                category: 'Viagens',
                description: 'Documentando minha aventura pelos Andes chilenos.'
            },
            {
                id: 3,
                title: 'Exemplo 3',
                thumbnail: 'https://picsum.photos/320/180?random=52',
                duration: '12:18',
                views: 1567,
                uploadDate: '2025-06-05',
                category: 'Pessoal',
                description: 'Tour completo pelo meu setup de trabalho atualizado.'
            },
            {
                id: 4,
                title: 'Exemplo 4',
                thumbnail: 'https://picsum.photos/320/180?random=53',
                duration: '9:23',
                views: 3201,
                uploadDate: '2025-05-28',
                category: 'Tutoriais',
                description: 'Passo a passo para implementar tema escuro em suas aplicações.'
            }
        ]
    },

    contos: {
        stories: [
            {
                id: 1,
                title: 'O Bug que Mudou Tudo',
                content: 'Era uma sexta-feira às 18h quando descobri o bug que estava afetando milhares de usuários...',
                category: 'Tecnologia',
                readTime: '5 min',
                publishDate: '2025-06-18',
                likes: 42,
                comments: 8,
                preview: 'Uma história sobre como um pequeno erro de código levou a uma grande descoberta...'
            },
            {
                id: 2,
                title: 'Aventuras na Patagônia',
                content: 'O vento gelado cortava meu rosto enquanto eu subia a montanha mais alta que já havia enfrentado...',
                category: 'Aventura',
                readTime: '8 min',
                publishDate: '2025-06-12',
                likes: 67,
                comments: 15,
                preview: 'Uma jornada inesquecível pelas paisagens mais selvagens da América do Sul...'
            },
            {
                id: 3,
                title: 'Primeira Vez Falando em Público',
                content: 'Minhas mãos suavam enquanto eu olhava para a plateia de 200 desenvolvedores...',
                category: 'Pessoal',
                readTime: '4 min',
                publishDate: '2025-06-05',
                likes: 89,
                comments: 23,
                preview: 'Como superei meu medo de falar em público e me tornei palestrante...'
            }
        ],
        categories: ['Todos', 'Tecnologia', 'Aventura', 'Pessoal', 'Reflexões'],
        stats: {
            totalStories: 12,
            totalReads: 5420,
            totalLikes: 892
        }
    },

    recados: {
        messages: [
            {
                id: 1,
                from: {
                    name: 'Ana Silva',
                    avatar: 'https://picsum.photos/40/40?random=60',
                    isOnline: true
                },
                content: 'Oi! Vi seu projeto no GitHub, ficou incrível! Podemos conversar sobre uma possível colaboração?',
                timestamp: '2025-06-20T09:15:00Z',
                isRead: false,
                isFromMe: false
            },
            {
                id: 2,
                from: {
                    name: 'Carlos Mendes',
                    avatar: 'https://picsum.photos/40/40?random=61',
                    isOnline: false
                },
                content: 'Valeu pelas dicas sobre React Hooks! Consegui implementar no meu projeto.',
                timestamp: '2025-06-19T16:30:00Z',
                isRead: true,
                isFromMe: false
            },
            {
                id: 3,
                from: {
                    name: 'Mariana Costa',
                    avatar: 'https://picsum.photos/40/40?random=62',
                    isOnline: true
                },
                content: 'Parabéns pela palestra no meetup! Foi muito esclarecedora.',
                timestamp: '2025-06-18T20:45:00Z',
                isRead: true,
                isFromMe: false
            },
            {
                id: 4,
                from: {
                    name: 'Você',
                    avatar: 'https://picsum.photos/40/40?random=10',
                    isOnline: true
                },
                content: 'Obrigado pelo feedback! Sempre disponível para ajudar a comunidade dev 😊',
                timestamp: '2025-06-18T21:00:00Z',
                isRead: true,
                isFromMe: true
            }
        ],
        stats: {
            unreadCount: 1,
            totalMessages: 47
        }
    },

    amigos: {
        categories: ['Todos', 'Online', 'Colegas de Trabalho', 'Família', 'Faculdade'],
        friends: [
            {
                id: 1,
                name: 'Ana Silva',
                avatar: 'https://picsum.photos/60/60?random=60',
                isOnline: true,
                lastSeen: null,
                mutualFriends: 12,
                friendSince: '2023-03-15',
                category: 'Colegas de Trabalho',
                bio: 'Frontend Developer | React Enthusiast'
            },
            {
                id: 2,
                name: 'Carlos Mendes',
                avatar: 'https://picsum.photos/60/60?random=61',
                isOnline: false,
                lastSeen: '2025-06-20T08:30:00Z',
                mutualFriends: 8,
                friendSince: '2022-07-22',
                category: 'Faculdade',
                bio: 'Full Stack Developer | Coffee Addict ☕'
            },
            {
                id: 3,
                name: 'Mariana Costa',
                avatar: 'https://picsum.photos/60/60?random=62',
                isOnline: true,
                lastSeen: null,
                mutualFriends: 15,
                friendSince: '2024-01-10',
                category: 'Colegas de Trabalho',
                bio: 'UX/UI Designer | Tech Speaker'
            },
            {
                id: 4,
                name: 'Pedro Santos',
                avatar: 'https://picsum.photos/60/60?random=63',
                isOnline: false,
                lastSeen: '2025-06-19T22:15:00Z',
                mutualFriends: 6,
                friendSince: '2021-11-05',
                category: 'Faculdade',
                bio: 'DevOps Engineer | Mountain Lover 🏔️'
            },
            {
                id: 5,
                name: 'Julia Oliveira',
                avatar: 'https://picsum.photos/60/60?random=64',
                isOnline: true,
                lastSeen: null,
                mutualFriends: 20,
                friendSince: '2020-05-18',
                category: 'Família',
                bio: 'Product Manager | Irmã mais nova'
            },
            {
                id: 6,
                name: 'Roberto Lima',
                avatar: 'https://picsum.photos/60/60?random=65',
                isOnline: false,
                lastSeen: '2025-06-20T07:45:00Z',
                mutualFriends: 9,
                friendSince: '2023-09-12',
                category: 'Colegas de Trabalho',
                bio: 'Backend Developer | API Specialist'
            }
        ],
        stats: {
            totalFriends: 47,
            onlineFriends: 12,
            mutualConnections: 156
        }
    }
};

// Service para simular chamadas de API
class ProfileMockService {


    static async getPaleta() {
        await simulateApiDelay();
        return {
            success: true,
            data: 'MOCK_DATA.paleta'
        };
    }


    // Busca dados da aba "Sobre"
    static async getSobre() {
        await simulateApiDelay();
        return {
            success: true,
            data: MOCK_DATA.sobre
        };
    }

    // Busca posts do feed
    static async getFeed(page = 1, limit = 10) {
        await simulateApiDelay();
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        return {
            success: true,
            data: {
                posts: MOCK_DATA.feed.posts.slice(startIndex, endIndex),
                stats: MOCK_DATA.feed.stats,
                pagination: {
                    currentPage: page,
                    totalPages: Math.ceil(MOCK_DATA.feed.posts.length / limit),
                    hasMore: endIndex < MOCK_DATA.feed.posts.length
                }
            }
        };
    }

    // Busca álbuns e fotos
    static async getFotos(albumId = null) {

        await simulateApiDelay();

        if (albumId) {
        
            const album = MOCK_DATA.fotos.albums.find(a => a.id === albumId);
        
            return {
                success: true,
                data: album || null
            };
        }

        return {
            success: true,
            data: MOCK_DATA.fotos
        };
    }

    // Busca vídeos
    static async getVideos(category = 'Todos') {
        await simulateApiDelay();

        let filteredVideos = MOCK_DATA.videos.videos;
        if (category !== 'Todos') {
            filteredVideos = MOCK_DATA.videos.videos.filter(v => v.category === category);
        }

        return {
            success: true,
            data: {
                categories: MOCK_DATA.videos.categories,
                videos: filteredVideos
            }
        };
    }

    // Busca contos/histórias
    static async getContos(category = 'Todos') {
        await simulateApiDelay();

        let filteredStories = MOCK_DATA.contos.stories;
        if (category !== 'Todos') {
            filteredStories = MOCK_DATA.contos.stories.filter(s => s.category === category);
        }

        return {
            success: true,
            data: {
                stories: filteredStories,
                categories: MOCK_DATA.contos.categories,
                stats: MOCK_DATA.contos.stats
            }
        };
    }

    // Busca recados/mensagens
    static async getRecados() {
        await simulateApiDelay();
        return {
            success: true,
            data: MOCK_DATA.recados
        };
    }

    // Busca amigos
    static async getAmigos(category = 'Todos') {

        await simulateApiDelay();

        let filteredFriends = MOCK_DATA.amigos.friends;
        if (category === 'Online') {
            filteredFriends = MOCK_DATA.amigos.friends.filter(f => f.isOnline);
        } else if (category !== 'Todos') {
            filteredFriends = MOCK_DATA.amigos.friends.filter(f => f.category === category);
        }

        return {
            success: true,
            data: {
                friends: filteredFriends,
                categories: MOCK_DATA.amigos.categories,
                stats: MOCK_DATA.amigos.stats
            }
        };
    }

    // Método genérico para buscar dados por aba
    static async getTabData(tabName, options = {}) {
        const tabMethods = {
            'Paleta': () => this.getPaleta(),
            'Sobre': () => this.getSobre(),
            'Feed': () => this.getFeed(options.page, options.limit),
            'Fotos': () => this.getFotos(options.albumId),
            'Vídeos': () => this.getVideos(options.category),
            'contos': () => this.getContos(options.category),
            'Recados': () => this.getRecados(),
            'Amigos': () => this.getAmigos(options.category)
        };

        const method = tabMethods[tabName];

        if (!method) {
            return {
                success: false,
                error: `Aba '${tabName}' não encontrada`
            };
        }

        try {
            return await method();
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
}

export default ProfileMockService;