function go(type) {
    const urls = {
        portfolio: 'https://example.com',
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        telegram: 'https://t.me'
    };
    window.open(urls[type], '_blank');
}
