/* Auron Digital — menu do celular, ano do rodapé e formulário que abre o WhatsApp já preenchido. */
(() => {
    const WHATSAPP = '5598987819486';

    const botao = document.querySelector('.menu__botao');
    const menu = document.getElementById('menu-principal');

    if (botao && menu) {
        const fechar = () => {
            menu.classList.remove('aberto');
            botao.setAttribute('aria-expanded', 'false');
            botao.setAttribute('aria-label', 'Abrir menu');
        };

        botao.addEventListener('click', () => {
            const abrir = !menu.classList.contains('aberto');
            menu.classList.toggle('aberto', abrir);
            botao.setAttribute('aria-expanded', String(abrir));
            botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
        });
        menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fechar));
        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape') {
                fechar();
            }
        });
    }

    document.querySelectorAll('[data-ano]').forEach((el) => {
        el.textContent = String(new Date().getFullYear());
    });

    const formulario = document.getElementById('formulario-contato');
    const assunto = document.getElementById('assunto');

    document.querySelectorAll('[data-assunto]').forEach((link) => {
        link.addEventListener('click', () => {
            if (assunto) {
                assunto.value = link.dataset.assunto;
            }
        });
    });

    if (formulario) {
        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault();
            const dados = new FormData(formulario);
            const linhas = [
                `Olá! Meu nome é ${dados.get('nome')}.`,
                dados.get('empresa') ? `Empresa: ${dados.get('empresa')}` : null,
                `Preciso de: ${dados.get('assunto')}`,
                dados.get('mensagem') ? `\n${dados.get('mensagem')}` : null,
            ].filter(Boolean);

            window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank', 'noopener');
        });
    }
})();
