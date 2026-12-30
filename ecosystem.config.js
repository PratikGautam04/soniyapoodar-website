module.exports = {
  apps: [
    {
      name: "SONIYAP",
      script: "node_modules/.bin/next",
      args: "start",
      cwd: "/home/actifyuser/NODE-APPS/soniya_potdar",
      instances: "1",
      exec_mode: "fork",
      watch: false,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "production",
        PORT: 3013,
      },
      error_file: "/var/log/pm2/SONIYAP-error.log",
      out_file: "/var/log/pm2/SONIYAP-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
    },
  ],
};
