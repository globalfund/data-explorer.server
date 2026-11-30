module.exports = {
  apps: [
    {
      name: 'the-data-explorer-api',
      script: 'dist/index.js',
      instances: 2,
      exec_mode: 'cluster',
      node_args: '--max-old-space-size=1536',
      max_memory_restart: '1500M',
      env: {NODE_ENV: 'development'},
      env_production: {NODE_ENV: 'production'},
      autorestart: true,
      restart_delay: 2000,
      min_uptime: '10s',
      max_restarts: 10,
      exp_backoff_restart_delay: 100,
      out_file: '/home/zim/app-logs/the-data-explorer-api/out.log',
      error_file: '/home/zim/app-logs/the-data-explorer-api/error.log',
      watch: false,
    },
  ],
};
