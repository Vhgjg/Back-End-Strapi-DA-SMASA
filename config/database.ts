import path from 'path';

export default ({ env }) => {
  if (env('NODE_ENV') === 'production') {
    return {
      connection: {
        client: 'postgres',
        connection: {
          connectionString: env('DATABASE_URL'),
          ssl: {
            rejectUnauthorized: false, // Diwajibkan agar koneksi ke Supabase aman
          },
        },
      },
    };
  }

  // Konfigurasi lokal (Development) saat kamu jalankan di komputer sendiri
  return {
    connection: {
      client: 'sqlite',
      connection: {
        filename: path.join(__dirname, '..', '..', env('DATABASE_FILENAME', '.tmp/data.db')),
      },
      useNullAsDefault: true,
    },
  };
};