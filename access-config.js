const bdgAccessConfig = typeof window === 'undefined' ? module.exports : window;
// PIN login Admin (6 digit). Ganti sesuai keinginan.
bdgAccessConfig.BDG_TEAM_PIN = '010627';

// Filled after deploying the bound Apps Script web app.
bdgAccessConfig.BDG_SHEETS_BRIDGE_URL = 'https://script.google.com/macros/s/AKfycbwtbQP3BBL9hvggq5RqrH77DomyydDTvnKENtK09FD4iBVpAxCcsRSTpddK-a1K2tra/exec';
