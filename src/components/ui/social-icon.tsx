import { X, Instagram, Youtube } from "lucide-react";

export const SocialIcon = ({ platform }: { platform: string }) => {
  const iconProps = { size: 18 };
  
  switch (platform) {
    case 'instagram':
      return <Instagram {...iconProps} className="text-white" />;
    case 'youtube':
      return <Youtube {...iconProps} className="text-white" />;
    case 'twitter':
    case 'tiktok':
      return (
        <div className="w-[18px] h-[18px] bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold">
          {platform === 'twitter' ? 'X' : 'T'}
        </div>
      );
    default:
      return <div className="w-[18px] h-[18px] bg-gray-400 rounded-sm" />;
  }
};
