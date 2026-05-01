import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // Seed Berita
    const beritas = await strapi.documents('api::berita.berita').findMany();
    if (beritas.length === 0) {
      await strapi.documents('api::berita.berita').create({
        data: {
          Judul_Berita: 'Pelantikan Bantara 2026',
          Ringkasan: 'Pelantikan Bantara merupakan kegiatan rutin tahunan untuk meresmikan anggota penegak bantara dengan semangat persaudaraan dan gotong royong.',
          Tanggal: '2026-06-15',
        },
        status: 'published' // v5 uses status for draft/published
      });
      await strapi.documents('api::berita.berita').create({
        data: {
          Judul_Berita: 'Bakti Sosial Ramadhan',
          Ringkasan: 'Bakti sosial kami laksanakan di berbagai panti asuhan untuk membantu sesama di bulan suci dengan membagikan 100 paket sembako.',
          Tanggal: '2026-04-10',
        },
        status: 'published'
      });
      await strapi.documents('api::berita.berita').create({
        data: {
          Judul_Berita: 'Lomba Tingkat Nasional',
          Ringkasan: 'Ambalan kita berhasil meraih juara 1 dalam lomba semaphore dan pioneering tingkat nasional di Bumi Perkemahan Cibubur.',
          Tanggal: '2026-08-20',
        },
        status: 'published'
      });
      console.log('✅ Seeded dummy data for Berita');
    }

    // Seed Anggota
    const anggotas = await strapi.documents('api::anggota.anggota').findMany();
    if (anggotas.length === 0) {
      await strapi.documents('api::anggota.anggota').create({
        data: {
          nama: 'Budi Santoso',
          Sie: 'Dewan Ambalan',
          telepon: '6281234567890',
        },
        status: 'published'
      });
      await strapi.documents('api::anggota.anggota').create({
        data: {
          nama: 'Siti Aminah',
          Sie: 'Humas',
          telepon: '6289876543210',
        },
        status: 'published'
      });
      await strapi.documents('api::anggota.anggota').create({
        data: {
          nama: 'Rizki Fadillah',
          Sie: 'Perlengkapan',
          telepon: '6285551234567',
        },
        status: 'published'
      });
      await strapi.documents('api::anggota.anggota').create({
        data: {
          nama: 'Aisyah Putri',
          Sie: 'Kerohanian',
          telepon: '6287779876543',
        },
        status: 'published'
      });
      console.log('✅ Seeded dummy data for Anggota');
    }

    // Set permissions for Public role to allow unauthenticated read access
    try {
      const roleService = strapi.plugin('users-permissions').service('role');
      const roles = await roleService.find();
      const publicRole = roles.find((r: any) => r.type === 'public');
      
      if (publicRole) {
          const publicRoleWithPermissions = await roleService.findOne(publicRole.id);
          let needsUpdate = false;
          
          if (publicRoleWithPermissions) {
              const permissionsToGrant = ['api::berita.berita.find', 'api::berita.berita.findOne', 'api::anggota.anggota.find', 'api::anggota.anggota.findOne'];
              
              for (const perm of permissionsToGrant) {
                  const [api, type, controller, action] = perm.split('.');
                  if (!publicRoleWithPermissions.permissions[api]) publicRoleWithPermissions.permissions[api] = { controllers: {} };
                  if (!publicRoleWithPermissions.permissions[api].controllers[controller]) publicRoleWithPermissions.permissions[api].controllers[controller] = {};
                  
                  if (!publicRoleWithPermissions.permissions[api].controllers[controller][action] || !publicRoleWithPermissions.permissions[api].controllers[controller][action].enabled) {
                      publicRoleWithPermissions.permissions[api].controllers[controller][action] = { enabled: true };
                      needsUpdate = true;
                  }
              }
              
              if (needsUpdate) {
                  await roleService.updateRole(publicRole.id, publicRoleWithPermissions);
                  console.log('✅ Updated public role permissions for testing');
              }
          }
      }
    } catch (err) {
      console.error('Error setting permissions:', err);
    }
  },
};
