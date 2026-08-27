import { createDashboardSchema } from '../../tools/jira/create-dashboard.js';
import { updateDashboardSchema } from '../../tools/jira/update-dashboard.js';

describe('dashboard share permission schemas', () => {
  const sharePermission = {
    type: 'global',
    view: true,
    edit: false
  };

  test('updateDashboard accepts object share permissions', () => {
    expect(() => updateDashboardSchema.parse({
      dashboardId: '10001',
      sharePermissions: [sharePermission]
    })).not.toThrow();
  });

  test('createDashboard accepts object share permissions', () => {
    expect(() => createDashboardSchema.parse({
      name: 'Team dashboard',
      sharePermissions: [sharePermission]
    })).not.toThrow();
  });

  test('both dashboard schemas reject primitive share permissions', () => {
    expect(() => updateDashboardSchema.parse({
      dashboardId: '10001',
      sharePermissions: ['global']
    })).toThrow();
    expect(() => createDashboardSchema.parse({
      name: 'Team dashboard',
      sharePermissions: ['global']
    })).toThrow();
  });
});
