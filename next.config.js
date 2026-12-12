/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.dicebear.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'api.dicebear.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'www.dmarge.com' },
      { protocol: 'https', hostname: 'cdn-icons.flaticon.com' },
      { protocol: 'https', hostname: 'kajabi-storefronts-production.kajabi-cdn.com' },
      { protocol: 'https', hostname: 'www.cityam.com' },
      { protocol: 'https', hostname: 'yt3.ggpht.com' },
      { protocol: 'https', hostname: 'media-exp1.licdn.com' },
      { protocol: 'https', hostname: 'scontent-lax3-1.xx.fbcdn.net' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'unsplash.com' },
      { protocol: 'https', hostname: 'source.unsplash.com' },
      { protocol: 'https', hostname: 'ibb.co' },
      { protocol: 'https', hostname: 'i.ibb.co' }
    ],
  },
}

module.exports = nextConfig
