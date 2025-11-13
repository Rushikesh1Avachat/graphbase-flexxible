/** @type {import('next').NextConfig} */
const nextConfig = {
    reactCompiler:true,
    images: {
        domains: ['lh3.googleusercontent.com', 'res.cloudinary.com', 'task.com']
    },
    experimental: {
        serverComponentsExternalPackages: ['cloudinary', 'graphql-request']
    },

}

module.exports = nextConfig;
