import type { ImgHTMLAttributes } from 'react';
import { useSeasonalLogo } from '@/lib/seasonalLogo';

/** Keep the existing image frame; never paint an unready or incorrect season. */
export function SeasonalLogo({ className = '', alt = '', ...props }: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>) {
  const src = useSeasonalLogo();
  return <img {...props} src={src} alt={alt} className={`${className}${src ? '' : ' invisible'}`} loading="eager" decoding="sync" fetchPriority="high" />;
}