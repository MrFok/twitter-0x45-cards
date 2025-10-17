export interface TwitterProfile {
  id: string;
  displayName: string;
  username: string;
  profileImage: string;
  bannerImage: string;
}

export const profiles: TwitterProfile[] = [
  {
    id: '1',
    displayName: 'Elon Musk',
    username: 'elonmusk',
    profileImage: 'https://pbs.twimg.com/profile_images/1815749056821346304/jS8I28PL_400x400.jpg',
    bannerImage: 'https://pbs.twimg.com/profile_banners/44196397/1690621312/1500x500',
  },
  {
    id: '2',
    displayName: 'OpenAI',
    username: 'OpenAI',
    profileImage: 'https://pbs.twimg.com/profile_images/1634058036934500352/b4F1eVpJ_400x400.jpg',
    bannerImage: 'https://pbs.twimg.com/profile_banners/2551000568/1704398078/1500x500',
  },
  {
    id: '3',
    displayName: 'Vercel',
    username: 'vercel',
    profileImage: 'https://pbs.twimg.com/profile_images/1801325703822331904/8dV6cHh7_400x400.jpg',
    bannerImage: 'https://pbs.twimg.com/profile_banners/1008440428717441024/1720641595/1500x500',
  },
  {
    id: '4',
    displayName: 'Next.js',
    username: 'nextjs',
    profileImage: 'https://pbs.twimg.com/profile_images/1468993891584073729/NTxhv0fE_400x400.jpg',
    bannerImage: 'https://pbs.twimg.com/profile_banners/1467726470533754880/1702440013/1500x500',
  },
];
