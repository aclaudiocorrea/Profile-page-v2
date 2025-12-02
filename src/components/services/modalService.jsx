// services/modalService.js

const ModalService = {
    
    delay: (ms = 500) => new Promise(resolve => setTimeout(resolve, ms)),

    // Array de fotos mock
    mockPhotos: [
        {
            id: 1,
            url: `https://picsum.photos/800/600?random=1`,
            uploadDate: '2025-06-19',
            title: `Foto 1`,
            description: `Esta é uma descrição detalhada da foto 1. Capturada com técnicas avançadas de fotografia.`,
            tags: ['Fotografia', 'Arte', 'Natureza'],
            stats: {
                views: 2540,
                likes: 345,
                comments: 23
            },
            comments: [
                {
                    id: 1,
                    user: 'zé',
                    text: 'Que técnica foi usada?',
                    avatar: 'https://randomuser.me/api/portraits/thumb/women/1.jpg',
                    timestamp: new Date().toISOString()
                },
                {
                    id: 2,
                    user: 'jão',
                    text: 'perfeita, parabéns!',
                    avatar: 'https://randomuser.me/api/portraits/thumb/men/1.jpg',
                    timestamp: new Date().toISOString()
                }
            ],
            profile: {
                name: 'João Fotógrafo',
                details: 'Fotógrafo Profissional',
                image: 'https://randomuser.me/api/portraits/thumb/men/5.jpg'
            }
        },
        {
            id: 2,
            url: `https://picsum.photos/800/600?random=2`,
            uploadDate: '2025-06-18',
            title: `Segunda Foto 2`,
            description: `2. Capturada com técnicas avançadas de fotografia.`,
            tags: ['Fotografia', 'Arte', 'Natureza'],
            stats: {
                views: 1890,
                likes: 234,
                comments: 18
            },
            comments: [
                {
                    id: 1,
                    user: 'Ana Silva',
                    text: 'Foto incrível!',
                    avatar: 'https://randomuser.me/api/portraits/thumb/women/1.jpg',
                    timestamp: new Date().toISOString()
                },
                {
                    id: 2,
                    user: 'Carlos Santos',
                    text: 'Composição perfeita.',
                    avatar: 'https://randomuser.me/api/portraits/thumb/men/1.jpg',
                    timestamp: new Date().toISOString()
                }
            ],
            profile: {
                name: 'João Fotógrafo',
                details: 'Fotógrafo Profissional',
                image: 'https://randomuser.me/api/portraits/thumb/men/5.jpg'
            }
        },
        {
            id: 3,
            url: `https://picsum.photos/800/600?random=3`,
            uploadDate: '2025-06-17',
            title: `Foto 3 nome 3`,
            description: `Esta é uma descrição detalhada da foto 3.`,
            tags: ['Fotografia', 'Arte', 'Natureza'],
            stats: {
                views: 3120,
                likes: 456,
                comments: 31
            },
            comments: [
                {
                    id: 1,
                    user: 'Maria',
                    text: 'comentario foto 3',
                    avatar: 'https://randomuser.me/api/portraits/thumb/women/1.jpg',
                    timestamp: new Date().toISOString()
                },
                {
                    id: 2,
                    user: 'José',
                    text: 'mais um comentário foto 3',
                    avatar: 'https://randomuser.me/api/portraits/thumb/men/1.jpg',
                    timestamp: new Date().toISOString()
                }
            ],
            profile: {
                name: 'João Fotógrafo',
                details: 'Fotógrafo Profissional',
                image: 'https://randomuser.me/api/portraits/thumb/men/5.jpg'
            }
        }
    ],

    // Simula uma chamada fetch real
    async getItemDetails(itemId, itemType = 'photo') {

        // Simula delay de rede
        await this.delay();

        try {
            
            // Busca a foto específica pelo ID
            const photo = this.mockPhotos.find(p => p.id === parseInt(itemId));

            const mockResponse = {
                ok: true,
                status: 200,
                json: async () => {
                    if (photo) {
                        return {
                            id: photo.id,
                            type: 'image',
                            url: photo.url,
                            title: photo.title,
                            description: photo.description,
                            tags: photo.tags,
                            stats: photo.stats,
                            comments: photo.comments,
                            profile: photo.profile
                        };
                    } else {
                        throw new Error('Foto não encontrada');
                    }
                }
            };

            return mockResponse;

        } catch (error) {
            throw new Error('Network error');
        }
    }
};

export default ModalService;