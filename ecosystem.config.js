module.exports = {
  apps: [
    {
      name: "visitka",
      script: "server.js",
      cwd: "/var/www/visitka/.next/standalone",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};
