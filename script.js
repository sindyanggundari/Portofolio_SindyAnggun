const menuButton = document.querySelector('.menu');
            const navLinks = document.querySelector('.nav-links');
            menuButton.addEventListener('click', () => {
                const open = navLinks.classList.toggle('open');
                menuButton.setAttribute('aria-expanded', open);
                menuButton.textContent = open ? '×' : '☰'
            }
            );
            navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuButton.setAttribute('aria-expanded', 'false');
                menuButton.textContent = '☰'
            }
            ));
            const languageToggle = document.querySelector('#languageToggle');
            document.querySelectorAll('[data-en], [data-en-html]').forEach(element => {
                element.dataset.idHtml = element.innerHTML
            }
            );
            document.querySelectorAll('[data-en-alt]').forEach(element => {
                element.dataset.idAlt = element.alt
            }
            );
            let currentLanguage = 'id';
            languageToggle.addEventListener('click', () => {
                currentLanguage = currentLanguage === 'id' ? 'en' : 'id';
                document.documentElement.lang = currentLanguage;
                document.querySelectorAll('[data-en], [data-en-html]').forEach(element => {
                    if (currentLanguage === 'en')
                        element.innerHTML = element.dataset.enHtml || element.dataset.en;
                    else
                        element.innerHTML = element.dataset.idHtml;
                }
                );
                document.querySelectorAll('[data-en-alt]').forEach(element => {
                    if (currentLanguage === 'en')
                        element.alt = element.dataset.enAlt;
                    else
                        element.alt = element.dataset.idAlt;
                }
                );
                if (currentLanguage === 'en') {
                    document.title = 'Sindy Anggundari — Professional Portfolio';
                    document.querySelector('meta[name="description"]').content = 'Sindy Anggundari’s professional portfolio: experience in bookkeeping, administration, operations, customer service, and content design.';
                } else {
                    document.title = 'Sindy Anggundari — Portofolio Profesional';
                    document.querySelector('meta[name="description"]').content = 'Portofolio profesional Sindy Anggundari: pengalaman di bookkeeping, administrasi, operasional, layanan pelanggan, dan desain konten.';
                }
                languageToggle.setAttribute('aria-label', currentLanguage === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
            }
            );
            document.querySelector('#year').textContent = new Date().getFullYear();