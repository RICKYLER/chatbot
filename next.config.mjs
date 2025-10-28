/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  env: {
    VENICE_API_KEY: process.env.VENICE_API_KEY,
  },
  // Specify the root directory to fix workspace issues
  turbopack: {
    root: "/root/v0-chat-auth-ui"
  }
}

export default nextConfig