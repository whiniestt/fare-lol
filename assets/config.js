/* Fare site configuration. Values are connected only to verified Fare endpoints. */
window.FARE_CONFIG = {
  name: 'Fare',
  inviteUrl: 'https://discord.com/oauth2/authorize?client_id=1514506916993306744&scope=bot+applications.commands&permissions=8',
  supportUrl: 'https://discord.gg/rgvaneUnDe',
  api: {
    base: 'https://avic-bot-production.up.railway.app',
    servers: '/api/servers',
    lookup: ''
  },
  mapServers: (raw) => {
    const list = Array.isArray(raw?.servers) ? raw.servers : [];
    return {
      servers: list.map((s) => ({
        name: s.name,
        iconUrl: s.icon || '',
        bannerUrl: s.banner || '',
        memberCount: Number(s.members) || 0
      })),
      memberTotal: list.reduce((sum, s) => sum + (Number(s.members) || 0), 0),
      serverTotal: Number(raw?.count) || list.length
    };
  },
  mapProfile: (raw) => raw,
  features: []
};
