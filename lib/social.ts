export type SocialLink = {
  label: string;
  href: string;
};

/**
 * Official DYGI accounts, taken from the live dygi.org bundle and verified
 * 2026-12-10. The YouTube handle @dygi belongs to an unrelated channel; the
 * official channel is the one below.
 */
export const socialLinks: SocialLink[] = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/dygigamers/',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/people/DYGI/61577432619258/',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dygi-disinvested-youth-gaming-initiative-b666bb371/',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/channel/UCyLDeRyWQdC2r68xsJ9figg',
  },
];

export const youtubeChannelUrl = socialLinks[3].href;
