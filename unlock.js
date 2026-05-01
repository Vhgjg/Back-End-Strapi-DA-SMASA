module.exports = async (strapi) => {
  try {
    const roleService = strapi.plugin('users-permissions').service('role');
    const roles = await roleService.find();
    const publicRole = roles.find((r) => r.type === 'public');
    
    if (publicRole) {
      const publicRoleWithPermissions = await roleService.findOne(publicRole.id);
      
      const permissionsToGrant = [
        'api::berita.berita.find', 
        'api::berita.berita.findOne', 
        'api::anggota.anggota.find', 
        'api::anggota.anggota.findOne'
      ];
      
      let needsUpdate = false;
      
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
          console.log('✅ Updated public role permissions (find/findOne for berita & anggota)');
      } else {
          console.log('✅ public role permissions already updated');
      }
    }
  } catch (err) {
    console.error('Failed to update permissions:', err);
  }
};
