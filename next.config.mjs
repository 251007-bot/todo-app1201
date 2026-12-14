
const isGitHubPages = process.env.GITHUB_PAGES === 'true'

const nextConfig = {
  output: 'export',
  ...(isGitHubPages && {
    basePath: '/todo-app1201',
    images: {
      unoptimized: true,
    },
  }),
}

export default nextConfig

