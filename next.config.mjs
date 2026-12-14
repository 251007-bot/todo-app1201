

const isGitHubPages = process.env.GITHUB_PAGES === 'true'

const nextConfig = {
  ...(isGitHubPages && {
    output: 'export',
    basePath: '/todo-app1201',
    images: {
      unoptimized: true,
    },
  }),
}

export default nextConfig


