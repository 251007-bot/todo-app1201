
const isGitHubPages = process.env.GITHUB_PAGES === 'true'

const nextConfig = {
  output: 'export',
  ...(isGitHubPages && {
    images: {
      unoptimized: true,
    },
  }),
}

export default nextConfig
