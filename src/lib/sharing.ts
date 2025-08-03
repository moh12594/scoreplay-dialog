export function getPlatformColor(platform: string) {
  switch (platform) {
    case 'instagram':
      return 'hsl(var(--social-instagram))';
    case 'youtube':
      return 'hsl(var(--social-youtube))';
    case 'twitter':
      return 'hsl(200 100% 50%)';
    case 'tiktok':
      return 'hsl(var(--social-tiktok))';
    default:
      return 'hsl(var(--muted))';
  }
};
