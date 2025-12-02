// dataLibrary.js

export const DATA_LIBRARY = {
    // Perfis de usuários
    userProfiles: {
        1: {
            name: "Nome do Usuário",
            age: { ele: 51, ela: 48 },
            location: "Rio de Janeiro/RJ",
            memberSince: "21 nov 2009",
            views: "170.000",
            lastLogin: "Hoje: 13h42m",
            onlineStatus: "Online agora a 100 mt de você",
            compatibility: 75,
            avatar: "https://randomuser.me/api/portraits/thumb/women/4.jpg",
            coverImage: "https://img.freepik.com/fotos-premium/ilustracao-3d-imagem-de-uma-paisagem-urbana-moderna-dentro-de-uma-esfera-de-vidro_741212-83.jpg"
        },
        2: {
            name: "João Silva",
            age: { ele: 28 },
            location: "São Paulo/SP",
            memberSince: "15 mai 2015",
            views: "45.320",
            lastLogin: "Ontem: 22h15m",
            onlineStatus: "Offline há 8 horas",
            compatibility: 68,
            avatar: "https://randomuser.me/api/portraits/thumb/men/2.jpg",
            coverImage: "https://picsum.photos/800/300?random=2"
        }
    },

    // Chamadas pessoais
    chamadasPessoais: {
        1: {
            title: "Chamada Pessoal",
            titleIcon: "RiChat3Fill",
            text: "Lorem ipsum dolor sit amet, consectetur.",
            maxChars: 40
        },
        2: {
            title: "Chamada Pessoal",
            titleIcon: "RiChat3Fill",
            text: "Especialista em criar experiências digitais que conectam pessoas.",
            maxChars: 60
        }
    },

    // Procurando por
    procurandoPor: {
        1: {
            title: "Procurando Por",
            titleIcon: "RiSearchLine",
            icons: [
                "GNRFemininoPerfil.png",
                "GNR-MasculinoPerfil.png",
                "GNR-CasalPerfil.png",
                "GNR-CasalElaElaPerfil.png"
            ]
        },
        2: {
            title: "Procurando Por",
            titleIcon: "RiSearchLine",
            icons: [
                "GNRFemininoPerfil.png",
                "GNR-CasalPerfil.png"
            ]
        }
    },

    // Disponibilidades
    disponibilidades: {
        1: {
            title: "Disponibilidades",
            titleIcon: "RiCheckboxCircleFill",
            items: [
                {
                    label: "Receber",
                    value: "Disponível em casa",
                    icon: "/public/images/Disponibilidades/Casa.png"
                },
                {
                    label: "Horários",
                    value: "Horários flexíveis",
                    icon: "/public/images/Disponibilidades/HorariosDisponivel.png"
                },
                {
                    label: "Viagens",
                    value: "Aceita viagens",
                    icon: "/public/images/Disponibilidades/Viagens.png"
                }
            ]
        },
        2: {
            title: "Disponibilidades",
            titleIcon: "RiCheckboxCircleFill",
            items: [
                {
                    label: "Receber",
                    value: "Não recebo em casa",
                    icon: "/public/images/Disponibilidades/Casa.png"
                },
                {
                    label: "Horários",
                    value: "Apenas finais de semana",
                    icon: "/public/images/Disponibilidades/HorariosDisponivel.png"
                }
            ]
        }
    },

    // Contatos
    contatos: {
        1: {
            title: "Contatos",
            titleIcon: "RiMailFill",
            items: [
                {
                    label: "WhatsApp",
                    value: "(21) 9 9999-9999",
                    icon: "RiWhatsappFill",
                    iconColor: "text-green-500"
                },
                {
                    label: "Skype",
                    value: "usuario.skype",
                    icon: "RiSkypeFill",
                    iconColor: "text-blue-500"
                },
                {
                    label: "Twitter",
                    value: "@usuario",
                    icon: "RiTwitterXFill",
                    iconColor: "text-blue-400"
                }
            ]
        },
        2: {
            title: "Contatos",
            titleIcon: "RiMailFill",
            items: [
                {
                    label: "WhatsApp",
                    value: "(11) 9 8888-8888",
                    icon: "RiWhatsappFill",
                    iconColor: "text-green-500"
                }
            ]
        }
    },

    // Badges/Selos
    badges: {
        1: [
            { icon: "AmigosReaisBubble.png", label: "Real" },
            { icon: "hot.png", label: "Hot" },
            { icon: "top.png", label: "Top" }
        ],
        2: [
            { icon: "AmigosReaisBubble.png", label: "Real" }
        ]
    },

    // Estatísticas do perfil
    profileStats: {
        1: [
            {
                icon: "RiCalendarCheckLine",
                label: "Membro desde",
                value: "21 nov 2009"
            },
            {
                icon: "RiEyeFill",
                label: "Vizualizações",
                value: "170.000"
            },
            {
                icon: "RiTimeFill",
                label: "Último Login",
                value: "Hoje: 23h59m"
            }
        ],
        2: [
            {
                icon: "RiCalendarCheckLine",
                label: "Membro desde",
                value: "15 mai 2015"
            },
            {
                icon: "RiEyeFill",
                label: "Visualizações",
                value: "45.320"
            }
        ]
    },

    // Amigos
    amigos: {
        1: {
            total: 128,
            online: 12,
            items: [
                {
                    id: 1,
                    name: "Ana Santos",
                    age: 30,
                    location: "Rio de Janeiro",
                    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
                    isOnline: true
                },
                {
                    id: 2,
                    name: "Carlos Silva",
                    age: 25,
                    location: "São Paulo",
                    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
                    isOnline: false
                }
            ]
        },
        2: {
            total: 64,
            online: 5,
            items: [
                {
                    id: 3,
                    name: "Maria Costa",
                    age: 27,
                    location: "Belo Horizonte",
                    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
                    isOnline: true
                }
            ]
        }
    },

    // Dados para aba "Sobre"
    aboutData: {
        1: {
            isCouple: true,
            pessoa1: {
                nome: "João Silva",
                informacoesPessoais: {
                    genero: { label: 'Gênero', value: 'Masculino' },
                    orientacao: { label: 'Orientação', value: 'Heterossexual' },
                    aniversario: { label: 'Aniversário', value: '15 de Março de 1996' }
                },
                habitos: {
                    fuma: { label: 'Fuma?', value: 'Não' },
                    bebe: { label: 'Bebe?', value: 'Socialmente' }
                }
            },
            pessoa2: {
                nome: "Maria Silva",
                informacoesPessoais: {
                    genero: { label: 'Gênero', value: 'Feminino' },
                    orientacao: { label: 'Orientação', value: 'Heterossexual' },
                    aniversario: { label: 'Aniversário', value: '27 de Março de 1998' }
                }
            },
            interesses: {
                gostaDe: { label: 'Gosta de', value: 'Viajar, programar e esportes radicais.' },
                procura: { label: 'Procura', value: 'Novas amizades e oportunidades na área tech.' }
            }
        }
    },

    // Posts do feed
    feedPosts: {
        1: [
            {
                id: 1,
                content: 'Acabei de finalizar um projeto incrível em React! 🚀',
                timestamp: '2025-01-20T10:30:00Z',
                likes: 24,
                comments: 8,
                shares: 3
            },
            {
                id: 2,
                content: 'Trilha no final de semana 🏔️',
                imageUrl: 'https://picsum.photos/400/300?random=1',
                timestamp: '2025-01-19T15:45:00Z',
                likes: 45,
                comments: 12,
                shares: 6
            }
        ]
    },

    // Fotos
    photos: {
        1: [
            {
                id: 1,
                url: 'https://picsum.photos/200/200?random=1',
                views: 1058,
                comments: 2,
                likes: 15,
                isCover: false
            },
            {
                id: 2,
                url: 'https://picsum.photos/200/200?random=2',
                views: 892,
                comments: 5,
                likes: 23,
                isCover: true
            }
        ]
    },

    // Vídeos
    videos: {
        1: [
            {
                id: 1,
                title: 'Como criar componentes reutilizáveis em React',
                thumbnail: 'https://picsum.photos/320/180?random=1',
                duration: '15:32',
                views: 2340,
                category: 'Tutoriais'
            }
        ]
    },

    // Mensagens/Recados
    messages: {
        1: [
            {
                id: 1,
                from: {
                    name: 'Ana Silva',
                    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
                    isOnline: true
                },
                content: 'Oi! Vi seu projeto no GitHub, ficou incrível!',
                timestamp: '2025-01-20T09:15:00Z',
                isRead: false
            }
        ]
    },

    // Padrinhos e Certificadores
    padrinhoseCertificadores: {
        1: {
            padrinho: null,
            certificadores: []
        },
        2: {
            padrinho: {
                id: "1",
                name: "João Silva",
                avatar: "https://randomuser.me/api/portraits/men/1.jpg"
            },
            certificadores: []
        },
        3: {
            padrinho: {
                id: "1",
                name: "João Silva",
                avatar: "https://randomuser.me/api/portraits/men/1.jpg"
            },
            certificadores: [
                {
                    id: "1",
                    name: "Maria Santos",
                    avatar: "https://randomuser.me/api/portraits/women/1.jpg"
                }
            ]
        },
        4: {
            padrinho: {
                id: "2",
                name: "Ana Costa",
                avatar: "https://randomuser.me/api/portraits/women/2.jpg"
            },
            certificadores: [
                {
                    id: "3",
                    name: "Pedro Lima",
                    avatar: "https://randomuser.me/api/portraits/men/3.jpg"
                },
                {
                    id: "2",
                    name: "Carlos Oliveira",
                    avatar: "https://randomuser.me/api/portraits/men/2.jpg"
                }
            ]
        },
        5: {
            padrinho: {
                id: "1",
                name: "João Silva",
                avatar: "https://randomuser.me/api/portraits/men/1.jpg"
            },
            certificadores: [
                {
                    id: "1",
                    name: "Maria Santos",
                    avatar: "https://randomuser.me/api/portraits/women/1.jpg"
                },
                {
                    id: "2",
                    name: "Carlos Oliveira",
                    avatar: "https://randomuser.me/api/portraits/men/2.jpg"
                },
                {
                    id: "3",
                    name: "joão da couves",
                    avatar: "https://randomuser.me/api/portraits/men/3.jpg"
                }
            ]
        },
        6: {
            padrinho: {
                id: "1",
                name: "João Silva",
                avatar: "https://randomuser.me/api/portraits/men/1.jpg"
            },
            certificadores: [
                {
                    id: "1",
                    name: "Maria Santos",
                    avatar: "https://randomuser.me/api/portraits/women/1.jpg"
                },
                {
                    id: "2",
                    name: "Carlos Oliveira",
                    avatar: "https://randomuser.me/api/portraits/men/2.jpg"
                },
                {
                    id: "3",
                    name: "joão da couves",
                    avatar: "https://randomuser.me/api/portraits/men/3.jpg"
                },
                {
                    id: "3",
                    name: "Zé do milho",
                    avatar: "https://randomuser.me/api/portraits/men/5.jpg"
                }
            ]
        }
    }
};