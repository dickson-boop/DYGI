export type SocialIcon = 'instagram' | 'facebook' | 'linkedin' | 'youtube';

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIcon;
};

/**
 * Official DYGI accounts, verified 2026-12-11.
 * The YouTube channel is @OfficialDYGI — confirmed by the author metadata on
 * every DYGI video embedded in the site. Do not use @dygi; that is an unrelated
 * personal channel.
 */
export const socialLinks: SocialLink[] = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/dygigamers/',
    icon: 'instagram',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/people/DYGI/61577432619258/',
    icon: 'facebook',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dygi-disinvested-youth-gaming-initiative-b666bb371/',
    icon: 'linkedin',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@OfficialDYGI',
    icon: 'youtube',
  },
];

export const youtubeChannelUrl = socialLinks[3].href;
