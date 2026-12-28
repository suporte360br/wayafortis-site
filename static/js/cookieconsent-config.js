import './cookieconsent.umd.js';

CookieConsent.run({
    guiOptions: {
        consentModal: {
            layout: "box",
            position: "bottom left",
            equalWeightButtons: true,
            flipButtons: false
        },
        preferencesModal: {
            layout: "box",
            position: "right",
            equalWeightButtons: true,
            flipButtons: false
        }
    },
    categories: {
        necessary: {
            readOnly: true
        },
        functionality: {},
        analytics: {},
        marketing: {}
    },
    language: {
        default: "pt",
        autoDetect: "",
        translations: {
            en: {
                consentModal: {
                    title: "Hello traveller, it's cookie time!",
                    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
                    acceptAllBtn: "Accept all",
                    acceptNecessaryBtn: "Reject all",
                    showPreferencesBtn: "Manage preferences",
                    footer: "<a href=\"#link\">Privacy Policy</a>\n<a href=\"#link\">Terms and conditions</a>"
                },
                preferencesModal: {
                    title: "Consent Preferences Center",
                    acceptAllBtn: "Accept all",
                    acceptNecessaryBtn: "Reject all",
                    savePreferencesBtn: "Save preferences",
                    closeIconLabel: "Close modal",
                    serviceCounterLabel: "Service|Services",
                    sections: [
                        {
                            title: "Cookie Usage",
                            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
                        },
                        {
                            title: "Strictly Necessary Cookies <span class=\"pm__badge\">Always Enabled</span>",
                            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                            linkedCategory: "necessary"
                        },
                        {
                            title: "Functionality Cookies",
                            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                            linkedCategory: "functionality"
                        },
                        {
                            title: "Analytics Cookies",
                            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                            linkedCategory: "analytics"
                        },
                        {
                            title: "Advertisement Cookies",
                            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                            linkedCategory: "marketing"
                        },
                        {
                            title: "More information",
                            description: "For any query in relation to my policy on cookies and your choices, please <a class=\"cc__link\" href=\"#yourdomain.com\">contact me</a>."
                        }
                    ]
                }
            },
            pt: {
                consentModal: {
                    title: "O nosso site usa cookies!",
                    description: "",
                    acceptAllBtn: "Aceitar todos",
                    acceptNecessaryBtn: "Rejeitar todos",
                    showPreferencesBtn: "Gerenciar preferências",
                    footer: "<a href=\"/politica-de-privacidade\">Política de privacidade</a>\n<a href=\"/termos-de-uso\">Termos de uso</a>"
                },
                preferencesModal: {
                    title: "Centro de Preferências de cookies",
                    acceptAllBtn: "Aceitar todos",
                    acceptNecessaryBtn: "Rejeitar todos",
                    savePreferencesBtn: "Savar preferências",
                    closeIconLabel: "Fechar",
                    serviceCounterLabel: "Serviços|Serviços",
                    sections: [
                        {
                            title: "A sua privacidade é importante para nós",
                            description: "Cookies são pequenos arquivos de texto que são armazenados no seu computador quando você visita um site. Utilizamos cookies para diversos fins e para aprimorar sua experiência no nosso site (por exemplo, para lembrar dos detalhes de login da sua conta).<br>Você pode alterar as suas preferências e recusar o armazenamento de certos tipos de cookies no seu computador enquanto navega no nosso site. Pode também remover todos os cookies já armazenados no seu computador - mas lembre-se de que isso pode impedir o uso de determinadas áreas no nosso site."
                        },
                        {
                            title: "Cookies essenciais <span class=\"pm__badge\">Sempre habilitados</span>",
                            description: "São necessários para o funcionamento do site e não podem ser desativados em nossos sistemas. Geralmente, eles só são configurados em resposta a ações feitas por você que correspondem a uma solicitação de serviços, como definir suas preferências de privacidade, fazer login ou preencher formulários.",
                            linkedCategory: "necessary"
                        },
                        {
                            title: "Cookies de funcionalidade",
                            description: "São usados para reconhecê-lo quando você retorna ao nosso site. Isso nos permite personalizar nosso conteúdo para você, saudá-lo pelo nome e lembrar suas preferências (por exemplo, sua escolha de idioma ou região).",
                            linkedCategory: "functionality"
                        },
                        {
                            title: "Cookies de desempenho",
                            description: "Permitem-nos contar visitas e fontes de tráfego, para que possamos medir e melhorar o desempenho do nosso site. Nos ajudam a saber quais páginas são mais e menos populares e ver como os visitantes se movimentam pelo site.",
                            linkedCategory: "analytics"
                        },
                        {
                            title: "Cookies de publicidade",
                            description: "São colocados por redes de publicidade com a permissão do operador do site. Eles lembram que você visitou um site e esta informação é compartilhada com outras organizações, como anunciantes.",
                            linkedCategory: "marketing"
                        },
                        {
                            title: "Mais informações",
                            description: "Podemos atualizar esta política de cookies periodicamente - portanto, recomendamos que você a reveja regularmente. Se tiver qualquer dúvida sobre o uso de cookies em nosso site, entre em <a class=\"cc__link\" href=\"/contato\">contato conosco</a>."
                        }
                    ]
                }
            }
        }
    }
});